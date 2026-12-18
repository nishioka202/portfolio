'use strict';

$(function () {
  const $toggle = $('.Toggle');
  const $menu = $('.NavMenu');

  function setMenu(open) {
    $toggle.toggleClass('active', open).attr('aria-expanded', String(open));
    $menu.stop(true, true)[open ? 'slideDown' : 'slideUp']();
  }

  $toggle.on('click', function () {
    setMenu(!$toggle.hasClass('active'));
  });

  // スマホではリンクを押したらメニューを閉じる
  $menu.on('click', 'a', function () {
    if ($toggle.is(':visible')) setMenu(false);
  });
});
