<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkConsentControl\Tracker;

use Piwik\Common;
use Piwik\Container\StaticContainer;
use Piwik\Log\LoggerInterface;
use Piwik\Plugins\FeinwerkConsentControl\Check\CheckScript;
use Piwik\Plugins\FeinwerkConsentControl\Check\Mark;
use Piwik\Tracker;
use Piwik\Tracker\RequestSet;

/** Hands out the script that checks a website, to a page its owner has opened for that. Without a valid sign there is nothing. */
class CheckHandler extends AnswerHandler
{
    /** the sign, without its prefix */
    public const PARAMETER = 'fwcc_check';

    public static function isAsked(): bool
    {
        return self::isGet(self::PARAMETER);
    }

    public function finish(Tracker $tracker, RequestSet $requestSet)
    {
        Common::sendHeader('Content-Type: application/javascript; charset=utf-8');
        Common::sendHeader('X-Content-Type-Options: nosniff');
        Common::sendHeader('Cache-Control: private, no-store');

        return self::script($_GET[self::PARAMETER] ?? '', time());
    }

    /** @param mixed $mark */
    public static function script($mark, int $now): string
    {
        try {
            $asked = Mark::read($mark, $now);

            return $asked === null ? '' : StaticContainer::get(CheckScript::class)->of($asked);
        } catch (\Throwable $e) {
            StaticContainer::get(LoggerInterface::class)->warning('Consent Control: the check of a website could not start: {message}', ['message' => $e->getMessage()]);

            return '';
        }
    }
}
