/* PokeSnug Max Conversion — global.js */
(function () {
  'use strict';

  var routes = window.themeRoutes || { cart: '/cart', cartAdd: '/cart/add', cartChange: '/cart/change', root: '/' };
  var strings = window.themeStrings || {};
  var settings = window.themeSettings || { cartType: 'drawer' };
  var designMode = window.Shopify && window.Shopify.designMode;

  function $(selector, ctx) { return (ctx || document).querySelector(selector); }
  function $$(selector, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(selector)); }

  function formatMoney(cents) {
    var format = settings.moneyFormat || '${{amount}}';
    var match = format.match(/\{\{\s*(\w+)\s*\}\}/);
    var key = match ? match[1] : 'amount';
    var noDecimals = key.indexOf('no_decimals') !== -1;
    var commaSeparator = key.indexOf('comma_separator') !== -1;
    var decimals = noDecimals ? 0 : 2;
    var thousands = commaSeparator ? '.' : ',';
    var decimal = commaSeparator ? ',' : '.';
    var fixed = (cents / 100).toFixed(decimals);
    var parts = fixed.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, thousands);
    var value = parts.length > 1 ? parts[0] + decimal + parts[1] : parts[0];
    return format.replace(/\{\{\s*\w+\s*\}\}/, value);
  }

  /* ---------- Announcement bar rotation ---------- */
  $$('[data-announcement-bar]').forEach(function (bar) {
    var slides = $$('.announcement-bar__slide', bar);
    if (slides.length < 2) return;
    var interval = parseInt(bar.dataset.interval, 10) || 4000;
    var index = 0;
    setInterval(function () {
      slides[index].classList.remove('is-active');
      index = (index + 1) % slides.length;
      slides[index].classList.add('is-active');
    }, interval);
  });

  /* ---------- Sticky header shadow ---------- */
  var header = $('[data-header]');
  if (header && header.classList.contains('header--sticky')) {
    window.addEventListener('scroll', function () {
      header.classList.toggle('is-scrolled', window.scrollY > 4);
    }, { passive: true });
  }

  /* ---------- Overlay helper ---------- */
  var overlay = $('[data-page-overlay]');
  function setOverlay(active) {
    if (overlay) overlay.classList.toggle('is-active', active);
    document.body.style.overflow = active ? 'hidden' : '';
  }

  /* ---------- Mobile menu ---------- */
  var mobileMenu = $('[data-mobile-menu]');
  var menuToggle = $('[data-menu-toggle]');
  function closeMobileMenu() {
    if (!mobileMenu) return;
    mobileMenu.classList.remove('is-open');
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
    setOverlay(false);
    setTimeout(function () { mobileMenu.hidden = true; }, 260);
  }
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', function () {
      mobileMenu.hidden = false;
      requestAnimationFrame(function () { mobileMenu.classList.add('is-open'); });
      menuToggle.setAttribute('aria-expanded', 'true');
      setOverlay(true);
    });
    $$('[data-menu-close]', mobileMenu).forEach(function (btn) {
      btn.addEventListener('click', closeMobileMenu);
    });
  }

  /* ---------- Search dropdown: close on outside click ---------- */
  var searchDetails = $('[data-search-details]');
  if (searchDetails) {
    document.addEventListener('click', function (e) {
      if (searchDetails.open && !searchDetails.contains(e.target)) searchDetails.open = false;
    });
    searchDetails.addEventListener('toggle', function () {
      if (searchDetails.open) {
        var input = $('.header__search-input', searchDetails);
        if (input) input.focus();
      }
    });
  }

  /* ---------- Cart drawer ---------- */
  function getDrawer() { return $('[data-cart-drawer]'); }

  function openCartDrawer() {
    var drawer = getDrawer();
    if (!drawer) return;
    drawer.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeCartDrawer() {
    var drawer = getDrawer();
    if (!drawer) return;
    drawer.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function updateCartCounts(count) {
    $$('[data-cart-count]').forEach(function (el) {
      el.textContent = count;
      el.classList.toggle('is-empty', count === 0);
    });
  }

  function refreshCartDrawer(openAfter) {
    return fetch(routes.root + '?sections=cart-drawer')
      .then(function (r) { return r.json(); })
      .then(function (sections) {
        var html = sections['cart-drawer'];
        if (!html) return;
        var doc = new DOMParser().parseFromString(html, 'text/html');
        var fresh = $('[data-cart-drawer]', doc);
        var current = getDrawer();
        if (fresh && current) {
          var wasOpen = current.classList.contains('is-open');
          current.replaceWith(fresh);
          if (wasOpen || openAfter) {
            requestAnimationFrame(function () { openCartDrawer(); });
          }
        }
        return fetch(routes.cart + '.js')
          .then(function (r) { return r.json(); })
          .then(function (cart) { updateCartCounts(cart.item_count); });
      })
      .catch(function () { /* network hiccup: leave current markup */ });
  }

  document.addEventListener('click', function (e) {
    var toggle = e.target.closest('[data-cart-toggle]');
    if (toggle && settings.cartType === 'drawer') {
      e.preventDefault();
      openCartDrawer();
      return;
    }
    if (e.target.closest('[data-cart-drawer-close]')) {
      closeCartDrawer();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeCartDrawer();
      closeMobileMenu();
    }
  });

  function changeLine(line, quantity) {
    return fetch(routes.cartChange + '.js', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ line: line, quantity: quantity })
    }).then(function () { return refreshCartDrawer(false); });
  }

  document.addEventListener('click', function (e) {
    var drawer = e.target.closest('[data-cart-drawer]');
    if (!drawer) return;

    var item = e.target.closest('[data-cart-item]');
    if (!item) return;
    var line = parseInt(item.dataset.line, 10);
    var field = $('[data-quantity-value]', item);
    var qty = field ? parseInt(field.value, 10) || 0 : 0;

    if (e.target.closest('[data-cart-remove]')) {
      e.preventDefault();
      changeLine(line, 0);
    } else if (e.target.closest('[data-quantity-plus]')) {
      e.preventDefault();
      changeLine(line, qty + 1);
    } else if (e.target.closest('[data-quantity-minus]')) {
      e.preventDefault();
      changeLine(line, Math.max(0, qty - 1));
    }
  });

  document.addEventListener('change', function (e) {
    var drawer = e.target.closest('[data-cart-drawer]');
    if (!drawer) return;
    var item = e.target.closest('[data-cart-item]');
    if (item && e.target.matches('[data-quantity-value]')) {
      changeLine(parseInt(item.dataset.line, 10), Math.max(0, parseInt(e.target.value, 10) || 0));
    }
  });

  /* ---------- Generic quantity +/- (product page, cart page) ---------- */
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-cart-drawer]')) return;
    var wrap = e.target.closest('.quantity-input');
    if (!wrap) return;
    var field = $('[data-quantity-value]', wrap);
    if (!field) return;
    var min = parseInt(field.min, 10);
    if (isNaN(min)) min = 0;
    var value = parseInt(field.value, 10) || min;
    if (e.target.closest('[data-quantity-plus]')) {
      field.value = value + 1;
    } else if (e.target.closest('[data-quantity-minus]')) {
      field.value = Math.max(min, value - 1);
    } else {
      return;
    }
    field.dispatchEvent(new Event('change', { bubbles: true }));
  });

  /* Cart page: auto-submit on quantity change */
  document.addEventListener('change', function (e) {
    var form = e.target.closest('.cart-page__form');
    if (form && e.target.matches('[data-quantity-value]')) form.submit();
  });

  /* ---------- Add to cart (AJAX) ---------- */
  function addToCart(body, button, textEl) {
    var originalText = textEl ? textEl.textContent : '';
    if (button) button.classList.add('is-loading');
    return fetch(routes.cartAdd + '.js', {
      method: 'POST',
      headers: { 'X-Requested-With': 'XMLHttpRequest' },
      body: body
    })
      .then(function (r) {
        return r.json().then(function (data) {
          if (!r.ok) throw data;
          return data;
        });
      })
      .then(function () {
        if (textEl) {
          textEl.textContent = strings.added || 'Added!';
          setTimeout(function () { textEl.textContent = originalText; }, 1800);
        }
        if (settings.cartType === 'drawer') {
          return refreshCartDrawer(true);
        }
        window.location.href = routes.cart;
      })
      .catch(function (err) {
        var message = (err && err.description) || strings.cartError || 'Could not add to cart.';
        var errorEl = $('[data-form-error]');
        if (errorEl) {
          errorEl.textContent = message;
          errorEl.hidden = false;
          setTimeout(function () { errorEl.hidden = true; }, 5000);
        } else {
          alert(message);
        }
      })
      .then(function () {
        if (button) button.classList.remove('is-loading');
      });
  }

  /* Quick add on product cards */
  document.addEventListener('submit', function (e) {
    var form = e.target.closest('[data-quick-add]');
    if (!form) return;
    e.preventDefault();
    addToCart(new FormData(form), $('button', form), $('[data-quick-add-text]', form));
  });

  /* Main product form */
  document.addEventListener('submit', function (e) {
    var form = e.target.closest('[data-product-form]');
    if (!form) return;
    e.preventDefault();
    addToCart(new FormData(form), $('[data-add-to-cart]', form), $('[data-add-to-cart-text]', form));
  });

  /* ---------- Product page ---------- */
  $$('[data-product-section]').forEach(function (section) {
    var jsonEl = $('[data-product-json]', section);
    var productData = null;
    try { productData = jsonEl ? JSON.parse(jsonEl.textContent) : null; } catch (err) { productData = null; }
    var variants = productData ? productData.variants : [];

    /* Gallery */
    function activateMedia(mediaId) {
      var target = $('[data-media-id="' + mediaId + '"]', section);
      if (!target) return;
      $$('.product__media-item', section).forEach(function (el) { el.classList.remove('is-active'); });
      target.classList.add('is-active');
      $$('.product__thumbnail', section).forEach(function (el) {
        el.classList.toggle('is-active', el.dataset.thumbnailFor === String(mediaId));
      });
    }
    $$('[data-thumbnail-for]', section).forEach(function (thumb) {
      thumb.addEventListener('click', function () { activateMedia(thumb.dataset.thumbnailFor); });
    });

    /* Variant picker */
    var picker = $('[data-variant-picker]', section);
    var form = $('[data-product-form]', section);
    var stickyBar = $('[data-sticky-atc]', section);
    var bundle = $('[data-bundle]', section);

    function currentVariant() {
      if (!form || !variants.length) return variants[0] || null;
      var idInput = $('[data-variant-id]', form);
      var id = idInput ? parseInt(idInput.value, 10) : null;
      return variants.find(function (v) { return v.id === id; }) || variants[0] || null;
    }

    /* Bundle quantity tiers */
    function updateBundlePrices(variant) {
      if (!bundle || !variant) return;
      $$('input[data-bundle-tier]', bundle).forEach(function (input) {
        var qty = parseInt(input.dataset.qty, 10) || 1;
        var discount = parseInt(input.dataset.discount, 10) || 0;
        var tier = input.closest('.bundle-tier');
        if (!tier) return;
        var total = Math.round(variant.price * qty * (100 - discount) / 100);
        var totalEl = $('[data-tier-total]', tier);
        var compareEl = $('[data-tier-compare]', tier);
        if (totalEl) totalEl.textContent = formatMoney(total);
        if (compareEl) compareEl.textContent = formatMoney(variant.price * qty);
      });
    }

    function applyBundleQuantity() {
      if (!bundle || !form) return;
      var checked = $('input[data-bundle-tier]:checked', bundle);
      if (!checked) return;
      var qty = parseInt(checked.dataset.qty, 10) || 1;
      var qtyInput = $('input[name="quantity"][data-quantity-value]', section);
      if (!qtyInput) qtyInput = $('input[name="quantity"]', form);
      if (!qtyInput) {
        qtyInput = document.createElement('input');
        qtyInput.type = 'hidden';
        qtyInput.name = 'quantity';
        form.appendChild(qtyInput);
      }
      qtyInput.value = qty;
    }

    if (bundle) {
      bundle.addEventListener('change', applyBundleQuantity);
      applyBundleQuantity();
      updateBundlePrices(currentVariant());
    }

    function findVariant() {
      var selected = [];
      $$('input[type="radio"][data-option-index]:checked', picker).forEach(function (input) {
        selected[parseInt(input.dataset.optionIndex, 10)] = input.value;
      });
      return variants.find(function (v) {
        return v.options.every(function (opt, i) { return opt === selected[i]; });
      }) || null;
    }

    function setButtonState(button, textEl, variant) {
      if (!button || !textEl) return;
      if (!variant) {
        button.disabled = true;
        textEl.textContent = strings.unavailable || 'Unavailable';
      } else if (!variant.available) {
        button.disabled = true;
        textEl.textContent = strings.soldOut || 'Sold out';
      } else {
        button.disabled = false;
        textEl.textContent = strings.addToCart || 'Add to cart';
      }
    }

    function onVariantChange() {
      var variant = findVariant();

      /* selected value labels */
      $$('fieldset.product__option', picker).forEach(function (fieldset) {
        var checked = $('input:checked', fieldset);
        var label = $('[data-selected-value]', fieldset);
        if (checked && label) label.textContent = checked.value;
      });

      if (form) {
        var idInput = $('[data-variant-id]', form);
        if (idInput && variant) idInput.value = variant.id;
        setButtonState($('[data-add-to-cart]', form), $('[data-add-to-cart-text]', form), variant);
      }

      /* price */
      var priceEl = $('[data-price]', section);
      var compareEl = $('[data-compare-price]', section);
      var badgeEl = $('[data-price-badge]', section);
      if (variant && priceEl) {
        priceEl.textContent = variant.priceFormatted;
        var onSale = variant.compare && variant.compare > variant.price;
        if (compareEl) {
          compareEl.hidden = !onSale;
          compareEl.innerHTML = onSale ? '<s>' + variant.compareFormatted + '</s>' : '';
        }
        if (badgeEl) {
          if (onSale) {
            var pct = Math.round(((variant.compare - variant.price) / variant.compare) * 100);
            badgeEl.hidden = false;
            badgeEl.textContent = '-' + pct + '%';
          } else {
            badgeEl.hidden = true;
          }
        }
        var priceWrapper = priceEl.closest('.price');
        if (priceWrapper) priceWrapper.classList.toggle('price--on-sale', !!onSale);
      }

      /* stock indicator */
      var stock = $('[data-stock-indicator]', section);
      if (stock && variant) {
        var threshold = parseInt(stock.dataset.threshold, 10) || 10;
        var low = $('[data-stock-low]', stock);
        var ok = $('[data-stock-ok]', stock);
        var lowText = $('[data-stock-low-text]', stock);
        var isLow = variant.managed && variant.available && variant.qty > 0 && variant.qty <= threshold;
        if (low) {
          low.hidden = !isLow;
          if (isLow && lowText) {
            lowText.textContent = lowText.textContent.replace(/\d+/, variant.qty);
          }
        }
        if (ok) ok.hidden = isLow || !variant.available;
      }

      /* media */
      if (variant && variant.mediaId) activateMedia(variant.mediaId);

      /* bundle tiers */
      if (variant) updateBundlePrices(variant);

      /* sticky bar */
      if (stickyBar && variant) {
        var stickyPrice = $('[data-sticky-price]', stickyBar);
        if (stickyPrice) stickyPrice.textContent = variant.priceFormatted;
        setButtonState($('[data-sticky-add]', stickyBar), $('[data-sticky-add-text]', stickyBar), variant);
      }

      /* url */
      if (variant && window.history.replaceState) {
        var url = new URL(window.location.href);
        url.searchParams.set('variant', variant.id);
        window.history.replaceState({}, '', url.toString());
      }
    }

    if (picker && variants.length) {
      picker.addEventListener('change', onVariantChange);
    }

    /* Sticky add-to-cart visibility + click */
    if (stickyBar && form) {
      var buyButton = $('[data-add-to-cart]', form);
      if ('IntersectionObserver' in window && buyButton) {
        var observer = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            var below = entry.boundingClientRect.top < 0;
            stickyBar.hidden = false;
            stickyBar.classList.toggle('is-visible', !entry.isIntersecting && below);
          });
        }, { threshold: 0 });
        observer.observe(buyButton);
      }
      var stickyAdd = $('[data-sticky-add]', stickyBar);
      if (stickyAdd) {
        stickyAdd.addEventListener('click', function () {
          addToCart(new FormData(form), stickyAdd, $('[data-sticky-add-text]', stickyBar));
        });
      }
    }
  });

  /* ---------- Countdown timers ---------- */
  $$('[data-countdown]').forEach(function (el) {
    var end = new Date(el.dataset.countdownEnd);
    var timer = $('[data-countdown-timer]', el);
    if (!timer || isNaN(end.getTime()) || end.getTime() <= Date.now()) return;

    el.hidden = false;
    var units = [
      { key: 'days', ms: 86400000, label: strings.days || 'Days' },
      { key: 'hours', ms: 3600000, label: strings.hours || 'Hrs' },
      { key: 'minutes', ms: 60000, label: strings.minutes || 'Min' },
      { key: 'seconds', ms: 1000, label: strings.seconds || 'Sec' }
    ];
    timer.innerHTML = units.map(function (u) {
      return '<div class="countdown-unit"><div class="countdown-unit__value" data-cd-' + u.key + '>0</div><div class="countdown-unit__label">' + u.label + '</div></div>';
    }).join('');

    var interval = setInterval(tick, 1000);
    function tick() {
      var diff = end.getTime() - Date.now();
      if (diff <= 0) {
        clearInterval(interval);
        el.hidden = true;
        return;
      }
      units.forEach(function (u) {
        var value = Math.floor(diff / u.ms);
        diff -= value * u.ms;
        var target = $('[data-cd-' + u.key + ']', timer);
        if (target) target.textContent = u.key === 'days' ? value : String(value).padStart(2, '0');
      });
    }
    tick();
  });

  /* ---------- Product recommendations ---------- */
  $$('[data-product-recommendations]').forEach(function (el) {
    var url = el.dataset.url;
    if (!url || el.querySelector('.product-grid')) return;
    fetch(url)
      .then(function (r) { return r.text(); })
      .then(function (text) {
        var doc = new DOMParser().parseFromString(text, 'text/html');
        var fresh = $('[data-product-recommendations]', doc);
        if (fresh && fresh.innerHTML.trim().length) el.innerHTML = fresh.innerHTML;
      })
      .catch(function () {});
  });

  /* ---------- Collection sorting & filtering ---------- */
  var filterForm = $('[data-filter-form]');
  if (filterForm) {
    var sortSelect = $('[data-sort-select]', filterForm);
    if (sortSelect) {
      sortSelect.addEventListener('change', function () { filterForm.submit(); });
    }
    filterForm.addEventListener('change', function (e) {
      if (e.target.matches('input[type="checkbox"]')) filterForm.submit();
    });
  }

  /* ---------- Email popup ---------- */
  var popup = $('[data-popup]');
  if (popup) {
    var popupStorageKey = 'pokesnug-popup-dismissed';

    var showPopup = function () {
      popup.hidden = false;
      requestAnimationFrame(function () { popup.classList.add('is-visible'); });
    };
    var hidePopup = function () {
      popup.classList.remove('is-visible');
      setTimeout(function () { popup.hidden = true; }, 300);
    };
    var dismissPopup = function () {
      hidePopup();
      var days = parseInt(popup.dataset.popupFrequency, 10) || 7;
      try { localStorage.setItem(popupStorageKey, String(Date.now() + days * 86400000)); } catch (err) {}
    };

    popup.addEventListener('click', function (e) {
      if (e.target === popup || e.target.closest('[data-popup-close]')) dismissPopup();
    });

    if (designMode) {
      document.addEventListener('shopify:section:select', function (e) {
        if (e.target.querySelector('[data-popup]')) showPopup();
      });
      document.addEventListener('shopify:section:deselect', function (e) {
        if (e.target.querySelector('[data-popup]')) hidePopup();
      });
    } else {
      var dismissedUntil = 0;
      try { dismissedUntil = parseInt(localStorage.getItem(popupStorageKey), 10) || 0; } catch (err) {}
      if (Date.now() > dismissedUntil) {
        setTimeout(showPopup, parseInt(popup.dataset.popupDelay, 10) || 8000);
      }
    }
  }

  /* ---------- Customer addresses ---------- */
  var addresses = $('[data-addresses]');
  if (addresses) {
    $$('[data-address-toggle]', addresses).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = document.getElementById(btn.dataset.addressToggle);
        if (target) target.hidden = !target.hidden;
      });
    });
    $$('[data-address-delete]', addresses).forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        if (!confirm(btn.dataset.confirmMessage || 'Delete this address?')) e.preventDefault();
      });
    });
    $$('select[data-address-country]', addresses).forEach(function (countrySelect) {
      var provinceSelect = countrySelect.closest('.contact__row')
        ? $('select[data-address-province]', countrySelect.closest('.contact__row'))
        : null;

      function updateProvinces() {
        if (!provinceSelect) return;
        var option = countrySelect.options[countrySelect.selectedIndex];
        var provinces = [];
        try { provinces = JSON.parse(option.getAttribute('data-provinces') || '[]'); } catch (err) {}
        provinceSelect.innerHTML = '';
        provinceSelect.closest('.field').style.display = provinces.length ? '' : 'none';
        provinces.forEach(function (pair) {
          var opt = document.createElement('option');
          opt.value = pair[0];
          opt.textContent = pair[1];
          if (provinceSelect.dataset.default === pair[0]) opt.selected = true;
          provinceSelect.appendChild(opt);
        });
      }

      var defaultCountry = countrySelect.dataset.default;
      if (defaultCountry) {
        for (var i = 0; i < countrySelect.options.length; i++) {
          if (countrySelect.options[i].value === defaultCountry) {
            countrySelect.selectedIndex = i;
            break;
          }
        }
      }
      countrySelect.addEventListener('change', updateProvinces);
      updateProvinces();
    });
  }
})();
