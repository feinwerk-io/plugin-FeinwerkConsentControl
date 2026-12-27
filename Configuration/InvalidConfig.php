<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkConsentControl\Configuration;

/**
 * A banner configuration that breaks a rule. Carries every place at once, so the editor can mark all fields.
 */
final class InvalidConfig extends \InvalidArgumentException
{
    /**
     * @param list<array{path: string, rule: string, allowed: string, values: string[]}> $errors
     */
    public function __construct(public readonly array $errors)
    {
        $lines = array_map(static fn(array $e): string => ($e['path'] === '' ? 'config' : "config: {$e['path']}") . ' ' . $e['allowed'], array_slice($errors, 0, 10));
        parent::__construct(implode('; ', $lines) . (count($errors) > 10 ? '; and ' . (count($errors) - 10) . ' more' : ''));
    }
}
