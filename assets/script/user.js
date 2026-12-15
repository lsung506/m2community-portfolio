
// DOM 이 모두 로드 되었을 때 실행
jQuery(function($) {

	if ($("div.mainCont").length) {
		$("div#headerWrap").addClass("hide")
		$("div.wrapper").addClass("main")

		$(window).scroll(function() {
			var scroll_h = $(window).scrollTop();
			if (scroll_h > $("div#headerWrap").outerHeight()) {
				$("div#headerWrap").removeClass("hide")
			} else {
				$("div#headerWrap").addClass("hide")
			}
		});
	}

	if ($("div.ecrf01").length) {
		$("div.wrapper").addClass("ecrf");

		if ($("div.ecrf03 li").length > 3) {
			$("div.ecrf03 ul").bxSlider({
				maxSlides:3,
				minSlides:3,
				moveSlides:1,
				slideWidth:394,
				slideMargin:10,
				pager:false,
				auto:true
			});
		}
	}

	$("div.contactus").on("click", "a.viewPop", function(){
		$("div.contactus div.popup").show();
		return false
	})

	$("div.contactus").on("click", ".close a", function(){
		$("div.contactus div.popup").hide();
		return false
	})


	$("div.newsletter").on("click", "a.viewPop", function(){
		$("div.newsletter div.layerPopup").fadeIn();
		$("div.newsletter div.layerPopup").animate({
			"right":"0"
		},1000);
		return false
	})

	$("div.newsletter").on("click", ".close a", function(){
		$("div.newsletter div.layerPopup").fadeOut();
		$("div.newsletter div.layerPopup").animate({
			"right":"-100%"
		},1000);
		return false
	});

	var i = 2;
	$(".scroll a").on("click", function(){
		$(this).attr("href","#main0" + i);		
		$('html,body').animate({scrollTop:$(this.hash).offset().top}, 500);

		i++
		return false
	});

});



