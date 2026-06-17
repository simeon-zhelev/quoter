/******/ (function(modules) { // webpackBootstrap
/******/ 	// The module cache
/******/ 	var installedModules = {};
/******/
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/
/******/ 		// Check if module is in cache
/******/ 		if(installedModules[moduleId]) {
/******/ 			return installedModules[moduleId].exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = installedModules[moduleId] = {
/******/ 			i: moduleId,
/******/ 			l: false,
/******/ 			exports: {}
/******/ 		};
/******/
/******/ 		// Execute the module function
/******/ 		modules[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/
/******/ 		// Flag the module as loaded
/******/ 		module.l = true;
/******/
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/
/******/
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = modules;
/******/
/******/ 	// expose the module cache
/******/ 	__webpack_require__.c = installedModules;
/******/
/******/ 	// define getter function for harmony exports
/******/ 	__webpack_require__.d = function(exports, name, getter) {
/******/ 		if(!__webpack_require__.o(exports, name)) {
/******/ 			Object.defineProperty(exports, name, { enumerable: true, get: getter });
/******/ 		}
/******/ 	};
/******/
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = function(exports) {
/******/ 		if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 			Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 		}
/******/ 		Object.defineProperty(exports, '__esModule', { value: true });
/******/ 	};
/******/
/******/ 	// create a fake namespace object
/******/ 	// mode & 1: value is a module id, require it
/******/ 	// mode & 2: merge all properties of value into the ns
/******/ 	// mode & 4: return value when already ns object
/******/ 	// mode & 8|1: behave like require
/******/ 	__webpack_require__.t = function(value, mode) {
/******/ 		if(mode & 1) value = __webpack_require__(value);
/******/ 		if(mode & 8) return value;
/******/ 		if((mode & 4) && typeof value === 'object' && value && value.__esModule) return value;
/******/ 		var ns = Object.create(null);
/******/ 		__webpack_require__.r(ns);
/******/ 		Object.defineProperty(ns, 'default', { enumerable: true, value: value });
/******/ 		if(mode & 2 && typeof value != 'string') for(var key in value) __webpack_require__.d(ns, key, function(key) { return value[key]; }.bind(null, key));
/******/ 		return ns;
/******/ 	};
/******/
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = function(module) {
/******/ 		var getter = module && module.__esModule ?
/******/ 			function getDefault() { return module['default']; } :
/******/ 			function getModuleExports() { return module; };
/******/ 		__webpack_require__.d(getter, 'a', getter);
/******/ 		return getter;
/******/ 	};
/******/
/******/ 	// Object.prototype.hasOwnProperty.call
/******/ 	__webpack_require__.o = function(object, property) { return Object.prototype.hasOwnProperty.call(object, property); };
/******/
/******/ 	// __webpack_public_path__
/******/ 	__webpack_require__.p = "";
/******/
/******/
/******/ 	// Load entry module and return exports
/******/ 	return __webpack_require__(__webpack_require__.s = "../src/assets/js/main.js");
/******/ })
/************************************************************************/
/******/ ({

/***/ "../src/assets/js/main.js":
/*!********************************!*\
  !*** ../src/assets/js/main.js ***!
  \********************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

/* WEBPACK VAR INJECTION */(function(jQuery) {;

(function ($, window, document, undefined) {
  var $win = $(window);
  var $doc = $(document);
  var quotePlusPlus;

  var Quoter = function Quoter() {
    this.$quote = $('.quote');
    this.$quotePages = $('.quote-pages');
    this.$quotePageTemplate = $('.quote-page-template').clone();
    this.$quoteSummary = $('.quote-summary-body');
    this.currentPage = 1;
    this.hasHeaderAndFooter = true;
    this.isInit = false;
    this.prices = {
      homepage: [{
        sections: 0.5,
        result: 'home-discounted "Discounted"'
      }, {
        sections: 1,
        result: 'home-discounted "Discounted"'
      }, {
        sections: 1.5,
        result: 'home-discounted "Discounted"'
      }, {
        sections: 2,
        result: 'home'
      }, {
        sections: 2.5,
        result: 'home'
      }, {
        sections: 3,
        result: 'home'
      }, {
        sections: 3.5,
        result: 'home'
      }, {
        sections: 4,
        result: 'home+sub-discounted'
      }, {
        sections: 4.5,
        result: 'home+sub'
      }, {
        sections: 5,
        result: 'home+sub'
      }, {
        sections: 5.5,
        result: 'home+sub+sub-discounted'
      }, {
        sections: 6,
        result: 'home+sub+sub-discounted'
      }, {
        sections: 6.5,
        result: 'home+sub*2'
      }, {
        sections: 7,
        result: 'home+sub*2'
      }, {
        sections: 7.5,
        result: 'home+sub*2+sub-discounted'
      }, {
        sections: 8,
        result: 'home+sub*2+sub-discounted'
      }, {
        sections: 8.5,
        result: 'home+sub*3'
      }, {
        sections: 9,
        result: 'home+sub*3'
      }, {
        sections: 9.5,
        result: 'home+sub*3+sub-discounted'
      }, {
        sections: 10,
        result: 'home+sub*3+sub-discounted'
      }, {
        sections: 10.5,
        result: 'home+sub*4'
      }, {
        sections: 11,
        result: 'home+sub*4'
      }, {
        sections: 11.5,
        result: 'home+sub*4+sub-discounted'
      }, {
        sections: 12,
        result: 'home+sub*4+sub-discounted'
      }, {
        sections: 12.5,
        result: 'home+sub*5'
      }, {
        sections: 13,
        result: 'home+sub*5'
      }, {
        sections: 13.5,
        result: 'home+sub*5+sub-discounted'
      }, {
        sections: 14,
        result: 'home+sub*5+sub-discounted'
      }, {
        sections: 14.5,
        result: 'home+sub*6'
      }, {
        sections: 15,
        result: 'home+sub*6'
      }],
      innerpage: [{
        sections: 0.5,
        result: 'sub-discounted "Discounted"'
      }, {
        sections: 1,
        result: 'sub-discounted "Discounted"'
      }, {
        sections: 1.5,
        result: 'sub'
      }, {
        sections: 2,
        result: 'sub'
      }, {
        sections: 2.5,
        result: 'sub'
      }, {
        sections: 3,
        result: 'sub+sub-discounted'
      }, {
        sections: 3.5,
        result: 'sub*2'
      }, {
        sections: 4,
        result: 'sub*2'
      }, {
        sections: 4.5,
        result: 'sub*2+sub-discounted'
      }, {
        sections: 5,
        result: 'sub*2+sub-discounted'
      }, {
        sections: 5.5,
        result: 'sub*3'
      }, {
        sections: 6,
        result: 'sub*3'
      }, {
        sections: 6.5,
        result: 'sub*3+sub-discounted'
      }, {
        sections: 7,
        result: 'sub*3+sub-discounted'
      }, {
        sections: 7.5,
        result: 'sub*4'
      }, {
        sections: 8,
        result: 'sub*4'
      }, {
        sections: 8.5,
        result: 'sub*4+sub-discounted'
      }, {
        sections: 9,
        result: 'sub*4+sub-discounted'
      }, {
        sections: 9.5,
        result: 'sub*5'
      }, {
        sections: 10,
        result: 'sub*5'
      }, {
        sections: 10.5,
        result: 'sub*5+sub-discounted'
      }, {
        sections: 11,
        result: 'sub*5+sub-discounted'
      }, {
        sections: 11.5,
        result: 'sub*6'
      }, {
        sections: 12,
        result: 'sub*6'
      }, {
        sections: 12.5,
        result: 'sub*6+sub-discounted'
      }, {
        sections: 13,
        result: 'sub*6+sub-discounted'
      }, {
        sections: 13.5,
        result: 'sub*7'
      }, {
        sections: 14,
        result: 'sub*7'
      }, {
        sections: 14.5,
        result: 'sub*7+sub-discounted'
      }, {
        sections: 15,
        result: 'sub*7+sub-discounted'
      }]
    };
    $('.quote-page-template').remove();
    this.init();
  };

  Quoter.prototype.init = function () {
    this.clonePage();
    this.bindEvents();
  };

  Quoter.prototype.bindEvents = function () {
    var self = this;
    self.$quote.on('click', '.qty button', function (event) {
      var $this = $(this);
      var direction = '';

      if ($this.hasClass('qty-less')) {
        direction = '-';
      } else if ($this.hasClass('qty-more')) {
        direction = '+';
      }

      ;
      self.microTXcount(direction, $this.parent());
    }).on('input', '.qty-field', function () {
      var $this = $(this);
      var fieldVal = parseInt($this.val(), 10);
      var $sectionContainer = $this.parent();
      self.microTXcount(fieldVal, $sectionContainer);
      self.calculateTotal($this.closest('.quote-page'));
    }).on('click', '.quote-new-row', function (event) {
      self.cloneRow($(this).closest('.table-quote'));
    }).on('click', '.quote-no-extra', function (event) {
      $(this).text('-1').closest('tr').addClass('disabled');
      self.hasHeaderAndFooter = false;
      self.calculateTotal($(this).closest('.quote-page'));
    }).on('click', '.quote-remove-row', function (event) {
      var $this = $(this);
      var $currentPage = $this.closest('.quote-page');
      $this.closest('tr').remove();
      self.calculateTotal($currentPage);
    }).on('change', '.quotePage', function (event) {
      self.calculateTotal($(this).closest('.quote-page'));
    }).on('click', '.quote-page-old thead', function (event) {
      $(this).closest('.quote-page').toggleClass('quote-page-expanded');
    }).on('click', '.quote-remove-page', function (event) {
      self.removePage($(this).closest('.quote-page'));
      event.preventDefault();
    }).on('click', '.quote-summary-toggle', function (event) {
      self.submitPage($('.quote-page:not(.quote-page-old)'), false);
      event.preventDefault();
    });
    $('.quote-submit').on('click', function (event) {
      self.submitPage($('.quote-page:not(.quote-page-old)'), true);
    });
    $doc.on('keydown', function (event) {
      var keyCode = event.keyCode;
      var isEnter = keyCode == 13;
      var isMinus = keyCode == 109 || keyCode == 189;
      var isPlus = keyCode == 107 || keyCode == 187;
      var $lastQuoteSection = $('.quote-section').eq(-1);
      var $closestTr = $(event.target).closest('tr');
      var notLastSection = $closestTr.next().hasClass('quote-section');
      var $qtyCont = notLastSection ? $closestTr.find('.qty') : $lastQuoteSection.find('.qty');

      if (isEnter) {
        self.cloneRow($closestTr.closest('.table-quote'));
      }

      ;

      if (isMinus) {
        self.microTXcount('-', $qtyCont);
        event.preventDefault();
      } else if (isPlus) {
        self.microTXcount('+', $qtyCont);
        event.preventDefault();
      }
    });
  };

  Quoter.prototype.clonePage = function () {
    var self = this;
    var $quotePageClone = this.$quotePageTemplate.clone().removeClass('quote-page-template').addClass('quote-page');
    var $radios = $quotePageClone.find('input[type="radio"]');
    var radioGroup = $radios.eq(0).attr('name');

    for (var i = 0; i < $radios.length; i++) {
      var $this = $($radios[i]);
      var radioId = $this.attr('id');
      $this.attr('id', radioId + self.currentPage);
      $this.next().attr('for', radioId + self.currentPage);
    }

    ;
    $radios.attr('name', radioGroup + self.currentPage);
    self.currentPage++;

    if (self.isInit) {
      $quotePageClone.find('.quote-extra').remove();
      $radios.eq(1).prop('checked', true);
      self.$quotePages.find('.quote-page').addClass('quote-page-old');
    }

    self.$quotePages.append($quotePageClone);
    $quotePageClone.find('.quote-page-name').focus().select();
    self.isInit = true;
  };

  Quoter.prototype.microTXcount = function (direction, $container) {
    var $qtyContainer = $container;
    var $qtyField = $qtyContainer.find('.qty-field');
    var fieldVal = parseInt($qtyField.val(), 10) ? parseInt($qtyField.val(), 10) : 0;
    var $sectionContainer = $qtyContainer.closest('tr').find('.quote-result span');

    if (direction == '-') {
      if (fieldVal != 0) {
        fieldVal--;
        $qtyField.val(fieldVal);
      }

      ;
    } else if (direction == '+') {
      fieldVal++;
      $qtyField.val(fieldVal);
    }

    $qtyField.focus();
    this.countSections(fieldVal, $sectionContainer);
    this.calculateTotal($qtyContainer.closest('.quote-page'));
  };

  Quoter.prototype.countSections = function (qty, $container) {
    var sectionsCount = 0;

    for (var i = 0; i < qty; i++) {
      if (i <= 5) {
        if (i % 4 == 0) {
          sectionsCount += 0.5;
        }
      } else {
        if (i % 5 == 0) {
          sectionsCount += 0.5;
        }
      }
    }

    ;
    $container.text(sectionsCount);
  };

  Quoter.prototype.calculateTotal = function ($container) {
    var $quotePage = $container;
    var $extraField = $quotePage.find('.quote-extra .quote-result span');
    var extraFieldVal = parseFloat($extraField.text());
    var isExtra = extraFieldVal >= 2;
    var subTotal = 0;
    var page = $quotePage.find($('.quotePage:checked')).data('page');
    var $results;
    var isDisabled = page == 'free' || page == 'popup';

    if (isExtra) {
      $results = $quotePage.find('tr:not(.quote-template)').find('.quote-result');
    } else {
      $results = $quotePage.find('.quote-section').find('.quote-result');
    }

    for (var i = 0; i < $results.length; i++) {
      var result = parseFloat($($results[i]).find('span').text());
      subTotal += result;
    }

    ;
    $extraField.parent().toggleClass('visible', isExtra);

    if (isExtra) {
      subTotal -= 1.5;
      $extraField.parent().find('em').text('extra: ' + (extraFieldVal - 1.5));
    }

    if (!this.hasHeaderAndFooter) {
      subTotal -= 1;
    }

    $quotePage.find('.quote-subtotal').text(subTotal + ' section/s');

    if (page !== undefined && !isDisabled) {
      for (var i = 0; i < this.prices[page].length; i++) {
        if (this.prices[page][i].sections == subTotal) {
          $quotePage.find('.quote-total').text(this.prices[page][i].result);
        }
      }

      ;
    }

    if (page == 'free') {
      $quotePage.find('.quote-total').text('free "Free"');
    }

    if (page == 'popup') {
      $quotePage.find('.quote-total').text('popup "Popup"');
    }

    $quotePage.toggleClass('quote-page-free', isDisabled);
  };

  Quoter.prototype.submitPage = function ($container, clone) {
    var $quotePageName = $container.find('.quote-page-name');
    var $quoteTotal = $container.find('.quote-total');
    var self = this;

    if ($quoteTotal.text() !== '') {
      if (clone) {
        self.clonePage();
        self.printSummary();
      } else {
        self.printSummary(true);
        setTimeout(function () {
          $('.js-clipboard').trigger('click');
        }, 300);
      }

      self.hasHeaderAndFooter = true;
    } else {
      alert('Enter MicroTX Count');
    }
  };

  Quoter.prototype.printSummary = function (notOld) {
    var self = this;
    var $pages = notOld ? $('.quote-total') : $('.quote-page-old .quote-total');
    self.$quoteSummary.text('');

    for (var i = 0; i < $pages.length; i++) {
      var $this = $($('.quote-total')[i]);
      var pageName = $this.closest('.quote-page').find('.quote-page-name').val();
      self.$quoteSummary.append(pageName + ': ' + $this.text() + '</br>').closest('.quote-summary').removeClass('quote-summary-hidden');
    }

    ;
  };

  Quoter.prototype.removePage = function ($page) {
    $page.remove();
    this.printSummary();
  };

  Quoter.prototype.cloneRow = function ($container) {
    var $template = $container.find('.quote-template');
    var $templateClone = $template.clone().removeClass('quote-template').addClass('quote-section');
    var sectionCount = $container.find('.table-body').find('.quote-section').length + 1;
    $templateClone.find('td:first-child input').val('Section ' + sectionCount + ':');
    $template.before($templateClone);
    $templateClone.find('.quote-name').focus().select();
    this.calculateTotal($container.closest('.quote-page'));
  };

  quotePlusPlus = new Quoter();
  $('.has-lightbox').magnificPopup({
    type: 'image',
    closeOnContentClick: true,
    mainClass: 'mfp-img-mobile',
    image: {
      verticalFit: true
    }
  });
  new Clipboard('.js-clipboard');
})(jQuery, window, document);
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! jquery */ "jquery")))

/***/ }),

/***/ "jquery":
/*!*************************!*\
  !*** external "jQuery" ***!
  \*************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = jQuery;

/***/ })

/******/ });