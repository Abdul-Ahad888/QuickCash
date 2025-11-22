


$(document).ready(function () {
  $('.radio-dropdown').on('click', function (e) {
    e.preventDefault();
    $(this).siblings('div.radio-select').slideToggle();
    $(this).toggleClass('active');
  });
});
