<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkConsentControl\Publish;

/** The JavaScript files of a banner. */
final class FileContent
{
    private const JSON = JSON_HEX_TAG | JSON_HEX_AMP | JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR;

    /**
     * @param string $runtime javascripts/dist/fwcc.js: a licence comment, then the script
     * @param array $config from Compiler::compile()
     */
    public static function banner(string $runtime, array $config): string
    {
        return self::start($runtime, 'fwConsentRuntime', $config);
    }

    /**
     * The script that checks a website.
     *
     * @param string $script javascripts/dist/check.js
     * @param array $data what it compares the page with
     */
    public static function check(string $script, array $data): string
    {
        return self::start($script, 'fwConsentCheck', $data);
    }

    private static function start(string $script, string $name, array $data): string
    {
        $end = strpos($script, "*/\n");
        $start = $end === false ? 0 : $end + 3;

        return substr($script, 0, $start) . '(function(){' . rtrim(substr($script, $start)) . "\n$name.start(" . json_encode($data, self::JSON) . ");})();\n";
    }

    /**
     * The own code of a banner, in a file of its own: a mistake in it keeps the services with own code off, but not the banner.
     *
     * @param array $config from ConfigValidator::normalize()
     * @return string empty without own code
     */
    public static function code(string $publicId, int $version, array $config): string
    {
        $targets = [];
        $all = array_merge([['id' => '*', 'code' => $config['code']]], $config['categories'], $config['services']);
        foreach ($all as $item) {
            $hooks = [];
            foreach ($item['code'] as $hook => $code) {
                $hooks[] = json_encode($hook, self::JSON) . ":async function(info){\n$code\n}";
            }
            if ($hooks !== []) {
                $targets[] = json_encode($item['id'], self::JSON) . ":{\n" . implode(",\n", $hooks) . "\n}";
            }
        }

        return $targets === [] ? '' : '(window.fwConsent=window.fwConsent||[]).push(["code",' . json_encode($publicId, self::JSON) . ",$version,{\n" . implode(",\n", $targets) . "\n}]);\n";
    }
}
