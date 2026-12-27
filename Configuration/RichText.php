<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkConsentControl\Configuration;

/**
 * Text with a little formatting: b, strong, i, em, p, ul, li, br and links. The banner never gets HTML, only the tree made
 * here, so nothing else can reach the page of a customer.
 */
final class RichText
{
    private const TAGS = ['b' => 'b', 'strong' => 'b', 'i' => 'i', 'em' => 'i', 'p' => 'p', 'ul' => 'ul', 'li' => 'li', 'br' => 'br', 'a' => 'a'];
    private const BLOCKS = ['p', 'ul', 'li'];

    /** opens the settings of the banner */
    public const OPEN_SETTINGS = '#fw-consent';

    /** https, or an address on the same website */
    public static function isLink(string $url): bool
    {
        return $url === self::OPEN_SETTINGS || (bool) preg_match('~^(https://[^/\s\\\\]|/(?![/\\\\]))[^\s\x00-\x1f\\\\]*$~i', $url);
    }

    /**
     * What is not allowed in this text: tags as "<name>", links as their address.
     *
     * @return string[]
     */
    public static function problems(string $html): array
    {
        $problems = [];
        foreach (self::tokens($html) as $token) {
            if ($token['type'] === 'other') {
                $problems[] = $token['text'];
            } elseif ($token['type'] === 'open' && $token['tag'] === 'a' && !self::isLink($token['href'])) {
                $problems[] = $token['href'] === '' ? '<a>' : $token['href'];
            }
        }

        return array_values(array_unique($problems));
    }

    /** Whether a tag of this text is still open at its end. A paragraph is not meant: the next one ends it. */
    public static function isOpen(string $html): bool
    {
        $open = [];
        foreach (self::tokens($html) as $token) {
            if ($token['type'] === 'open' && $token['tag'] !== 'br') {
                $open[] = $token['tag'];
            } elseif ($token['type'] === 'close' && in_array($token['tag'], $open, true)) {
                array_splice($open, array_search($token['tag'], $open, true));
            }
        }

        return array_diff($open, ['p']) !== [];
    }

    /**
     * "text", ["b", [...]], ["br"], ["a", "https://...", [...]]
     *
     * @return list<string|array>
     */
    public static function toTree(string $html): array
    {
        $stack = [['tag' => '', 'href' => '', 'nodes' => []]];
        $close = static function () use (&$stack): void {
            $done = array_pop($stack);
            $stack[count($stack) - 1]['nodes'][] = $done['tag'] === 'a' ? ['a', $done['href'], $done['nodes']] : [$done['tag'], $done['nodes']];
        };
        foreach (self::tokens($html) as $token) {
            $top = count($stack) - 1;
            if ($token['type'] === 'text') {
                $last = count($stack[$top]['nodes']) - 1;
                if ($last >= 0 && is_string($stack[$top]['nodes'][$last])) {
                    $stack[$top]['nodes'][$last] .= $token['text'];
                } else {
                    $stack[$top]['nodes'][] = $token['text'];
                }
            } elseif ($token['type'] === 'open' && $token['tag'] === 'br') {
                $stack[$top]['nodes'][] = ['br'];
            } elseif ($token['type'] === 'open' && ($token['tag'] !== 'a' || self::isLink($token['href']))) {
                $stack[] = ['tag' => $token['tag'], 'href' => $token['href'], 'nodes' => []];
            } elseif ($token['type'] === 'close' && in_array($token['tag'], array_column($stack, 'tag'), true)) {
                while ($stack[count($stack) - 1]['tag'] !== $token['tag']) {
                    $close();
                }
                $close();
            }
        }
        while (count($stack) > 1) {
            $close();
        }

        return self::breakLines($stack[0]['nodes']);
    }

    /** Line ends become line breaks, except between paragraphs and lists. */
    private static function breakLines(array $nodes): array
    {
        $isBlock = static fn($node): bool => is_array($node) && in_array($node[0], self::BLOCKS, true);
        $result = [];
        foreach ($nodes as $i => $node) {
            if (is_array($node)) {
                $at = $node[0] === 'a' ? 2 : 1;
                if (isset($node[$at])) {
                    $node[$at] = self::breakLines($node[$at]);
                }
                $result[] = $node;
                continue;
            }
            $lines = explode("\n", str_replace(["\r\n", "\r"], "\n", $node));
            if (trim($node, "\n\r\t ") === '' && count($lines) > 1 && ($isBlock($nodes[$i - 1] ?? null) || $isBlock($nodes[$i + 1] ?? null))) {
                continue;
            }
            foreach ($lines as $n => $line) {
                if ($n > 0) {
                    $result[] = ['br'];
                }
                if ($line !== '') {
                    $result[] = $line;
                }
            }
        }

        return $result;
    }

    /** @return list<array{type: string, tag: string, href: string, text: string}> */
    private static function tokens(string $html): array
    {
        $tokens = [];
        $parts = preg_split('~(<!--.*?(?:-->|$)|</?[a-z][^<>]*>?)~is', $html, -1, PREG_SPLIT_DELIM_CAPTURE | PREG_SPLIT_NO_EMPTY) ?: [];
        foreach ($parts as $part) {
            if (!preg_match('~^<(/?)([a-z][a-z0-9]*)([^<>]*)>?$~is', $part, $m)) {
                $isComment = strncmp($part, '<!--', 4) === 0;
                $tokens[] = ['type' => $isComment ? 'other' : 'text', 'tag' => '', 'href' => '', 'text' => $isComment ? $part : self::decode($part)];
                continue;
            }
            $tag = self::TAGS[strtolower($m[2])] ?? null;
            if ($tag === null) {
                $tokens[] = ['type' => 'other', 'tag' => '', 'href' => '', 'text' => '<' . strtolower($m[2]) . '>'];
                continue;
            }
            $href = '';
            if ($tag === 'a' && preg_match('~(?:^|\s)href\s*=\s*(?:"([^"]*)"|\'([^\']*)\'|([^\s"\'>]+))~i', $m[3], $h)) {
                $href = trim(self::decode(end($h)));
            }
            $tokens[] = ['type' => $m[1] === '/' ? 'close' : 'open', 'tag' => $tag, 'href' => $href, 'text' => ''];
        }

        return $tokens;
    }

    private static function decode(string $text): string
    {
        return html_entity_decode($text, ENT_QUOTES | ENT_HTML5, 'UTF-8');
    }
}
