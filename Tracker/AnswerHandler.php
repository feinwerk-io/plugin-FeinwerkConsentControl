<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\FeinwerkConsentControl\Tracker;

use Piwik\Tracker;
use Piwik\Tracker\Handler;
use Piwik\Tracker\RequestSet;

/** Answers a question of the banner at matomo.php, the one address of Matomo that websites can always reach. Nothing is recorded. */
abstract class AnswerHandler extends Handler
{
    public function init(Tracker $tracker, RequestSet $requestSet)
    {
    }

    public function process(Tracker $tracker, RequestSet $requestSet)
    {
    }

    public function onAllRequestsTracked(Tracker $tracker, RequestSet $requestSet)
    {
    }

    public function onException(Tracker $tracker, RequestSet $requestSet, \Exception $e)
    {
    }

    /** A page asks with a simple request that carries this parameter. */
    protected static function isGet(string $parameter): bool
    {
        return isset($_GET[$parameter]) && ($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'GET';
    }
}
