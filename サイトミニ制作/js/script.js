$(function () {
	$('.burger').on('click', function () {
		$(this).toggleClass('is-active');
		$('.nav').toggleClass('is-active');
		$('.burger__bg').fadeToggle();
		$('body').toggleClass('is-active');
	});

	$('.burger__bg').on('click', function () {
		$('.burger').removeClass('is-active');
		$('.nav').removeClass('is-active');
		$(this).fadeOut();
		$('body').removeClass('is-active');
	});

	$('.nav__item a').on('click', function () {
		$('.burger').removeClass('is-active');
		$('.nav').removeClass('is-active');
		$('.burger__bg').fadeOut();
		$('body').removeClass('is-active');
	});
});
