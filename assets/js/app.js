(function () {
  "use strict";

  const products = {
    plain: { name: "Lạp xưởng truyền thống", prices: { 300: 95000, 500: 150000, 1000: 300000 } },
    pepper: { name: "Lạp xưởng tiêu sọ", prices: { 300: 95000, 500: 150000, 1000: 300000 } }
  };
  const weightLabels = { 300: "300g", 500: "500g", 1000: "1kg" };
  const storageKey = "thaiphong-cart-v1";
  let cart = readCart();

  function readCart() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
      if (!Array.isArray(saved)) throw new TypeError("Giỏ hàng đã lưu không đúng định dạng.");
      return saved.filter(function (item) {
        return item && products[item.flavor] && products[item.flavor].prices[item.weight] && Number.isInteger(item.quantity) && item.quantity > 0;
      });
    } catch (error) {
      console.warn("Không thể đọc giỏ hàng đã lưu; website sẽ dùng giỏ hàng mới.", error);
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(cart));
    } catch (error) {
      console.error("Không thể lưu giỏ hàng vào bộ nhớ trình duyệt.", error);
      notify("Trình duyệt không lưu được giỏ hàng. Bạn vẫn có thể tiếp tục trong phiên này.");
    }
  }

  function money(amount) {
    return new Intl.NumberFormat("vi-VN").format(amount) + "đ";
  }

  function cartTotal() {
    return cart.reduce(function (sum, item) {
      return sum + products[item.flavor].prices[item.weight] * item.quantity;
    }, 0);
  }

  function cartQuantity() {
    return cart.reduce(function (sum, item) { return sum + item.quantity; }, 0);
  }

  function notify(message) {
    if (window.Swal) {
      window.Swal.fire({ toast: true, position: "top-end", icon: "success", title: message, showConfirmButton: false, timer: 2200, timerProgressBar: true, customClass: { popup: "toast-alert" } });
    } else {
      console.info(message);
    }
  }

  function showInfo(title, text) {
    if (window.Swal) {
      window.Swal.fire({ icon: "info", title: title, text: text, confirmButtonText: "Đã hiểu", confirmButtonColor: "#6d2729" });
    } else {
      window.alert(title + "\n" + text);
    }
  }

  function renderHeaderFooter() {
    const headerSlot = document.querySelector("[data-site-header]");
    if (headerSlot) {
      const currentPage = location.pathname.split("/").pop() || "index.html";
      const links = [
        ["index.html", "Trang chủ"],
        ["gioi-thieu.html", "Giới thiệu"],
        ["san-pham.html", "Sản phẩm"],
        ["khach-si.html", "Khách sỉ"],
        ["goc-am-thuc.html", "Góc ẩm thực"],
        ["lien-he.html", "Liên hệ"]
      ];
      const nav = links.map(function (link) {
        const active = currentPage === link[0] ? ' aria-current="page"' : "";
        return '<a href="' + link[0] + '"' + active + ">" + link[1] + "</a>";
      }).join("");
      headerSlot.innerHTML =
        '<header class="site-header"><div class="header-inner">' +
        '<a class="brand" href="index.html" aria-label="Thái Phong - Trang chủ"><span class="brand__seal">TP</span><span class="brand__words"><strong>THÁI PHONG</strong><small>Đặc sản Cao Lãnh</small></span></a>' +
        '<nav class="site-nav" id="primary-navigation" aria-label="Điều hướng chính">' + nav + "</nav>" +
        '<div class="header-actions"><button class="cart-trigger" type="button" data-open-cart aria-label="Mở giỏ hàng"><i data-lucide="shopping-bag"></i><span class="cart-count" data-cart-count>0</span></button><a class="header-order" href="san-pham.html">Đặt hàng</a><button class="menu-toggle" type="button" aria-label="Mở menu" aria-expanded="false" aria-controls="primary-navigation"><i data-lucide="menu"></i></button></div>' +
        "</div></header>";
    }

    const footerSlot = document.querySelector("[data-site-footer]");
    if (footerSlot) {
      footerSlot.innerHTML =
        '<footer class="site-footer"><div class="container footer-main">' +
        '<div class="footer-brand"><a class="brand" href="index.html"><span class="brand__seal">TP</span><span class="brand__words"><strong>THÁI PHONG</strong><small>Đặc sản Cao Lãnh</small></span></a><p>Đậm vị truyền thống – Trọn tình đặc sản Cao Lãnh. Từ mảnh đất Đồng Tháp gửi chút vị quê đến bàn ăn nhà bạn.</p><a class="text-link" href="gioi-thieu.html">Về Thái Phong <i data-lucide="arrow-up-right"></i></a></div>' +
        '<div><h2 class="footer-heading">Khám phá</h2><nav class="footer-links" aria-label="Liên kết cuối trang"><a href="san-pham.html">Sản phẩm</a><a href="gioi-thieu.html#quy-trinh">Quy trình sản xuất</a><a href="goc-am-thuc.html">Góc ẩm thực</a><a href="khach-si.html">Khách sỉ & quà biếu</a></nav></div>' +
        '<div class="footer-contact"><h2 class="footer-heading">Liên hệ</h2><p><i data-lucide="map-pin"></i><span>197–199 Thiên Hộ Dương, P. Hòa Thuận,<br>TP. Cao Lãnh, Đồng Tháp</span></p><p><i data-lucide="phone"></i><a href="tel:+84917424747">0917 424 747</a></p><p><i data-lucide="message-circle"></i><a href="https://zalo.me/0917424747" target="_blank" rel="noopener noreferrer">Nhắn Zalo</a></p><a class="footer-heading" href="lien-he.html#chinh-sach">Chính sách & bảo quản</a></div>' +
        '</div><div class="container footer-bottom"><p>© <span data-current-year></span> Lạp Xưởng Thái Phong. Bảo lưu mọi quyền.</p><p>Đặc sản Cao Lãnh · Đồng Tháp</p></div></footer>' +
        '<div class="floating-actions" aria-label="Liên hệ nhanh"><a href="tel:+84917424747" aria-label="Gọi Lạp Xưởng Thái Phong"><i data-lucide="phone"></i></a><a href="https://zalo.me/0917424747" target="_blank" rel="noopener noreferrer" aria-label="Nhắn Zalo"><i data-lucide="message-circle"></i></a></div>' +
        '<button class="back-top" type="button" aria-label="Quay lên đầu trang"><i data-lucide="arrow-up"></i></button>';
    }

    const cartSlot = document.querySelector("[data-cart-root]");
    if (cartSlot) {
      cartSlot.innerHTML =
        '<div class="cart-backdrop" data-cart-backdrop></div><aside class="cart-drawer" id="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title" aria-hidden="true" tabindex="-1">' +
        '<div class="cart-header"><h2 id="cart-title">Giỏ hàng</h2><button class="cart-close" type="button" data-close-cart aria-label="Đóng giỏ hàng"><i data-lucide="x"></i></button></div>' +
        '<div class="cart-items" data-cart-items></div><div class="cart-summary"><span>Tạm tính</span><strong data-cart-total>0đ</strong></div>' +
        '<form class="checkout-form" data-checkout-form><h3>Thông tin nhận hàng</h3>' +
        '<label>Họ và tên<input name="name" autocomplete="name" required></label><label>Số điện thoại<input name="phone" type="tel" autocomplete="tel" inputmode="tel" required></label>' +
        '<label>Địa chỉ nhận hàng<input name="address" autocomplete="street-address" required></label><label>Hình thức giao hàng<select name="delivery"><option>Giao tiêu chuẩn toàn quốc</option><option>Hỏa tốc nội thành TP.HCM</option></select></label>' +
        '<label>Thanh toán<select name="payment"><option>Thanh toán khi nhận hàng (COD)</option><option>Chuyển khoản (chưa tích hợp VietQR)</option></select></label>' +
        '<label>Ghi chú<textarea name="note" rows="2"></textarea></label>' +
        '<p class="checkout-note">Đây là giao diện chờ backend: chưa gửi đơn, chưa tạo thanh toán hoặc tính phí vận chuyển. Không nhập thông tin thật.</p>' +
        '<button class="button button--primary" type="submit">Gửi yêu cầu đặt hàng <i data-lucide="arrow-up-right"></i></button><p class="cart-privacy">Thông tin biểu mẫu chỉ được kiểm tra trên trình duyệt và không được gửi đi.</p></form></aside>';
    }
  }

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === "function") window.lucide.createIcons();
  }

  function renderCart() {
    document.querySelectorAll("[data-cart-count]").forEach(function (count) { count.textContent = String(cartQuantity()); });
    const itemsTarget = document.querySelector("[data-cart-items]");
    const totalTarget = document.querySelector("[data-cart-total]");
    if (!itemsTarget || !totalTarget) return;
    if (cart.length === 0) {
      itemsTarget.innerHTML = '<p class="cart-empty">Giỏ hàng đang trống.<br>Hãy chọn hương vị nhà mình yêu thích nhé.</p>';
    } else {
      itemsTarget.innerHTML = cart.map(function (item, index) {
        const product = products[item.flavor];
        const itemPrice = product.prices[item.weight];
        return '<article class="cart-line"><div><strong class="cart-line__name">' + product.name + '</strong><span class="cart-line__meta">' + weightLabels[item.weight] + " · " + money(itemPrice) + '</span><div class="cart-line__tools"><button type="button" data-quantity-change="-1" data-index="' + index + '" aria-label="Giảm số lượng"><i data-lucide="minus"></i></button><span>' + item.quantity + '</span><button type="button" data-quantity-change="1" data-index="' + index + '" aria-label="Tăng số lượng"><i data-lucide="plus"></i></button><button class="cart-line__remove" type="button" data-remove-item="' + index + '">Xóa</button></div></div><strong class="cart-line__price">' + money(itemPrice * item.quantity) + "</strong></article>";
      }).join("");
    }
    totalTarget.textContent = money(cartTotal());
    refreshIcons();
  }

  function openCart() {
    const drawer = document.querySelector(".cart-drawer");
    const backdrop = document.querySelector("[data-cart-backdrop]");
    if (!drawer || !backdrop) return;
    renderCart();
    drawer.classList.add("is-open");
    backdrop.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-locked");
    const closeButton = drawer.querySelector("[data-close-cart]");
    if (closeButton) closeButton.focus();
  }

  function closeCart() {
    const drawer = document.querySelector(".cart-drawer");
    const backdrop = document.querySelector("[data-cart-backdrop]");
    if (!drawer || !backdrop) return;
    drawer.classList.remove("is-open");
    backdrop.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    document.body.classList.remove("is-locked");
  }

  function addProduct(flavor) {
    if (!products[flavor]) return;
    const selector = Array.from(document.querySelectorAll("[data-weight-select]")).find(function (select) {
      return select.dataset.weightSelect === flavor;
    });
    const weight = selector ? Number(selector.value) : 300;
    if (!products[flavor].prices[weight]) {
      showInfo("Chưa chọn được quy cách", "Vui lòng chọn một khối lượng hợp lệ trước khi thêm sản phẩm.");
      return;
    }
    const existing = cart.find(function (item) { return item.flavor === flavor && item.weight === weight; });
    if (existing) existing.quantity += 1;
    else cart.push({ flavor: flavor, weight: weight, quantity: 1 });
    saveCart();
    renderCart();
    notify("Đã thêm " + products[flavor].name + " vào giỏ.");
  }

  function initFilters() {
    const flavorFilter = document.querySelector("#flavor-filter");
    const weightFilter = document.querySelector("#weight-filter");
    if (!flavorFilter || !weightFilter) return;
    function applyFilters() {
      document.querySelectorAll("[data-product-listing]").forEach(function (card) {
        const matchesFlavor = flavorFilter.value === "all" || card.dataset.flavor === flavorFilter.value;
        card.hidden = !matchesFlavor;
        if (weightFilter.value !== "all") {
          const selector = card.querySelector("[data-weight-select]");
          if (selector && Array.from(selector.options).some(function (option) { return option.value === weightFilter.value; })) {
            selector.value = weightFilter.value;
          }
        }
      });
    }
    flavorFilter.addEventListener("change", applyFilters);
    weightFilter.addEventListener("change", applyFilters);
  }

  function init() {
    renderHeaderFooter();
    refreshIcons();
    renderCart();
    initFilters();
    document.querySelectorAll("[data-current-year]").forEach(function (node) { node.textContent = String(new Date().getFullYear()); });

    if (window.AOS && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.AOS.init({ duration: 650, easing: "ease-out-cubic", once: true, offset: 45 });
    }
    if (window.Swiper && document.querySelector(".hero-swiper")) {
      new window.Swiper(".hero-swiper", { loop: true, speed: 750, autoplay: { delay: 4800, disableOnInteraction: false }, pagination: { el: ".swiper-pagination", clickable: true }, a11y: { enabled: true } });
    }

    document.addEventListener("click", function (event) {
      const target = event.target instanceof Element ? event.target : null;
      if (!target) return;
      const openButton = target.closest("[data-open-cart]");
      if (openButton) { event.preventDefault(); openCart(); return; }
      if (target.closest("[data-close-cart]") || target.matches("[data-cart-backdrop]")) { closeCart(); return; }
      const menuButton = target.closest(".menu-toggle");
      if (menuButton) {
        const nav = document.querySelector(".site-nav");
        const isOpen = menuButton.getAttribute("aria-expanded") === "true";
        menuButton.setAttribute("aria-expanded", String(!isOpen));
        menuButton.setAttribute("aria-label", isOpen ? "Mở menu" : "Đóng menu");
        if (nav) nav.classList.toggle("is-open", !isOpen);
        return;
      }
      const addButton = target.closest("[data-add-product]");
      if (addButton) { addProduct(addButton.dataset.addProduct); return; }
      const changeButton = target.closest("[data-quantity-change]");
      if (changeButton) {
        const index = Number(changeButton.dataset.index);
        const amount = Number(changeButton.dataset.quantityChange);
        if (!Number.isInteger(index) || !cart[index]) return;
        cart[index].quantity += amount;
        if (cart[index].quantity <= 0) cart.splice(index, 1);
        saveCart();
        renderCart();
        return;
      }
      const removeButton = target.closest("[data-remove-item]");
      if (removeButton) {
        const index = Number(removeButton.dataset.removeItem);
        if (Number.isInteger(index) && cart[index]) {
          cart.splice(index, 1);
          saveCart();
          renderCart();
        }
        return;
      }
      if (target.closest(".back-top")) window.scrollTo({ top: 0, behavior: "smooth" });
    });

    document.addEventListener("submit", function (event) {
      const form = event.target;
      if (!(form instanceof HTMLFormElement)) return;
      if (form.matches("[data-checkout-form]")) {
        event.preventDefault();
        if (!form.reportValidity()) return;
        if (cart.length === 0) {
          showInfo("Giỏ hàng đang trống", "Hãy chọn sản phẩm trước khi tiếp tục.");
          return;
        }
        showInfo("Website chưa kết nối backend", "Đơn hàng chưa được gửi và thông tin chưa được lưu. Vui lòng đặt hàng qua điện thoại 0917 424 747 hoặc Zalo 0917 424 747.");
        return;
      }
      if (form.matches("[data-local-only-form]")) {
        event.preventDefault();
        if (!form.reportValidity()) return;
        const purpose = form.dataset.formPurpose || "yêu cầu";
        showInfo("Biểu mẫu chưa được gửi", "Website chưa kết nối backend nên " + purpose + " chưa được gửi hoặc lưu. Vui lòng liên hệ trực tiếp qua điện thoại 0917 424 747 hoặc Zalo.");
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeCart();
        const nav = document.querySelector(".site-nav");
        const menu = document.querySelector(".menu-toggle");
        if (nav) nav.classList.remove("is-open");
        if (menu) { menu.setAttribute("aria-expanded", "false"); menu.setAttribute("aria-label", "Mở menu"); }
      }
    });

    const backTop = document.querySelector(".back-top");
    if (backTop) {
      window.addEventListener("scroll", function () {
        backTop.classList.toggle("is-visible", window.scrollY > 500);
      }, { passive: true });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
}());
