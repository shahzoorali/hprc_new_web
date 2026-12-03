<?php
  require_once __DIR__ . '/config.php';

  $dbhost = hprc_secret('DB_HOST', '103.21.59.27');
  $dbuser = hprc_secret('DB_USER', 'hprcin_hyd');
  $dbpass = hprc_secret('DB_PASS');
  $dbname = hprc_secret('DB_NAME', 'hprcin_hyd');

  $conn = mysqli_connect($dbhost, $dbuser, $dbpass, $dbname);

  if (!$conn) {
    die('Could not connect: ' . mysqli_connect_error());
  }
?>
