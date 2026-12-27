$(document).ready(function() {
	$('.gallery-wrapper').each(function() {
		var $wrapper = $(this);
		var $gallery = $wrapper.find('.gallery');

		if (!$gallery.length) {
			return;
		}

		var $items = $gallery.find('.thumbnail');
		var $sizer = $gallery.find('.thumbnail-sizer');
		var requestedColumns = parseInt($wrapper.attr('data-columns'), 10) || 4;

		function sizeTiles() {
			var galleryWidth = $gallery.width();
			var maxColumns = galleryWidth <= 360 ? 1 : galleryWidth <= 560 ? 2 : galleryWidth <= 800 ? 3 : requestedColumns;
			var columns = Math.min(requestedColumns, maxColumns);
			var cellWidth = galleryWidth / columns;

			$sizer.css('width', cellWidth + 'px');
			$items.each(function() {
				var $item = $(this);
				var columnsWide = $item.hasClass('thumbnail-wide') ? Math.min(2, columns) : 1;
				var rowsTall = $item.hasClass('thumbnail-tall') ? 2 : 1;

				$item.css({
					width: (cellWidth * columnsWide - 8) + 'px',
					height: (cellWidth * rowsTall - 8) + 'px'
				});
			});
		}

		sizeTiles();

		$gallery.isotope({
			layoutMode: 'masonry',
			itemSelector: '.thumbnail',
			percentPosition: true,
			masonry: {
				columnWidth: '.thumbnail-sizer'
			}
		});

		var resizeTimer;
		$(window).on('resize', function() {
			clearTimeout(resizeTimer);
			resizeTimer = setTimeout(function() {
				sizeTiles();
				$gallery.isotope('layout');
			}, 100);
		});

		$wrapper.find('.gallery-filter').on('click', function() {
			var $button = $(this);
			var filter = $button.attr('data-filter');

			$wrapper.find('.gallery-filter').removeClass('active');
			$button.addClass('active');
			$gallery.isotope({ filter: filter });
		});

		$gallery.on('mouseenter focusin', '.thumbnail', function() {
			$(this).addClass('preview-active');
		}).on('mouseleave', '.thumbnail', function() {
			$(this).removeClass('preview-active');
		}).on('focusout', '.thumbnail', function(event) {
			if (!event.relatedTarget || !$.contains(this, event.relatedTarget)) {
				$(this).removeClass('preview-active');
			}
		});

		$gallery.magnificPopup({
			delegate: 'a.thumbnail-image',
			type: 'image',
			tLoading: 'Loading image #%curr%...',
			mainClass: 'mfp-img-mobile',
			gallery: {
				enabled: true,
				navigateByImgClick: true,
				preload: [0, 1]
			},
			image: {
				tError: '<a href="%url%">The image #%curr%</a> could not be loaded.',
				titleSrc: function(item) {
					var title = item.el.attr('title') || '';
					var description = item.el.attr('data-description') || '';
					return title + (description ? '<small>' + description + '</small>' : '');
				}
			},
			zoom: {
				enabled: true,
				duration: 300
			}
		});
	});
});
