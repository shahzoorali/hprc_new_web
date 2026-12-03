<?php
// Secrets for the payment app. Values come from the environment (php-fpm pool
// `env[...]`, Apache SetEnv) or, failing that, from the untracked
// payment/secrets.php, which returns an array of NAME => value.
// Never put literal secrets in tracked files.

if (!function_exists('hprc_secret')) {
    function hprc_secret($name, $default = null)
    {
        static $local = null;

        $value = getenv($name);
        if ($value !== false && $value !== '') {
            return $value;
        }
        if (!empty($_SERVER[$name])) {
            return $_SERVER[$name];
        }

        if ($local === null) {
            $file = __DIR__ . '/secrets.php';
            $local = is_file($file) ? (array) (include $file) : [];
        }
        if (isset($local[$name]) && $local[$name] !== '') {
            return $local[$name];
        }

        if ($default !== null) {
            return $default;
        }

        error_log("hprc_secret: missing required secret $name");
        http_response_code(500);
        exit('Server configuration error. Please contact HPRC.');
    }
}
