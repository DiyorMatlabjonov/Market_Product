import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const savedLanguage = localStorage.getItem("lang") || "ru";

const resources = {
  ru: {
    translation: {
      brand: "Green Basket",
      nav: {
        home: "Главная",
        cart: "Корзина",
        orders: "Мои заказы",
        login: "Войти",
        register: "Регистрация",
        logout: "Выйти"
      },
      common: {
        search: "Поиск",
        category: "Категория",
        all: "Все",
        loading: "Загрузка...",
        save: "Сохранить",
        checkout: "Оформить заказ",
        addToCart: "В корзину",
        empty: "Пусто",
        total: "Итого",
        qty: "Кол-во"
      },
      home: {
        title: "Свежие продукты с доставкой",
        subtitle: "Закажите продукты онлайн и получите доставку до двери.",
        noProducts: "Товары не найдены"
      },
      cart: {
        title: "Корзина",
        empty: "Ваша корзина пуста",
        toCheckout: "Перейти к оформлению"
      },
      checkout: {
        title: "Оформление доставки",
        kicker: "Доставка по Самарканду",
        subtitle: "Выберите точку на карте, а мы сразу посчитаем расстояние и стоимость доставки.",
        authRequired: "Чтобы оформить заказ, войдите в аккаунт.",
        addressTitle: "Адрес доставки",
        addressSubtitle: "Оставьте адрес и телефон, чтобы курьер быстро вас нашел.",
        city: "Город",
        street: "Улица",
        house: "Дом",
        apartment: "Квартира",
        phone: "Телефон",
        payment: "Оплата",
        mapTitle: "Точка на карте",
        mapSubtitle: "Нажмите на карту Самарканда и выберите место доставки.",
        mapRulesTitle: "Правила доставки",
        mapRuleFree: "До {{distance}} км доставка бесплатно.",
        mapRulePaid: "Дальше действует фиксированная цена {{fee}}.",
        pointSelected: "Точка выбрана",
        pickPoint: "Выберите точку",
        pointRequired: "Сначала выберите точку доставки на карте.",
        summaryTitle: "Сводка заказа",
        summarySubtitle: "Итог обновляется автоматически.",
        itemsTotal: "Товары",
        distance: "Расстояние",
        deliveryFee: "Доставка",
        grandTotal: "К оплате",
        noteTitle: "Комментарий к заказу",
        note: "Комментарий",
        cash: "Наличными",
        card: "Картой",
        submit: "Подтвердить заказ",
        success: "Заказ успешно создан"
      },
      auth: {
        loginTitle: "Вход",
        registerTitle: "Регистрация",
        name: "Имя",
        email: "Email",
        password: "Пароль",
        phone: "Телефон",
        submitLogin: "Войти",
        submitRegister: "Создать аккаунт"
      },
      orders: {
        title: "Мои заказы",
        noOrders: "Заказов пока нет",
        status: "Статус",
        created: "Создан",
        distance: "Расстояние",
        deliveryFee: "Доставка"
      },
      status: {
        pending: "Новый",
        confirmed: "Подтвержден",
        packed: "Собран",
        on_the_way: "В пути",
        delivered: "Доставлен",
        cancelled: "Отменен"
      }
    }
  },
  uz: {
    translation: {
      brand: "Green Basket",
      nav: {
        home: "Bosh sahifa",
        cart: "Savat",
        orders: "Buyurtmalarim",
        login: "Kirish",
        register: "Ro'yxatdan o'tish",
        logout: "Chiqish"
      },
      common: {
        search: "Qidirish",
        category: "Kategoriya",
        all: "Barchasi",
        loading: "Yuklanmoqda...",
        save: "Saqlash",
        checkout: "Buyurtma berish",
        addToCart: "Savatga",
        empty: "Bo'sh",
        total: "Jami",
        qty: "Soni"
      },
      home: {
        title: "Yangi mahsulotlar yetkazib berish bilan",
        subtitle: "Mahsulotlarni onlayn buyurtma qiling va eshikkacha oling.",
        noProducts: "Mahsulot topilmadi"
      },
      cart: {
        title: "Savat",
        empty: "Savatingiz bo'sh",
        toCheckout: "Buyurtmaga o'tish"
      },
      checkout: {
        title: "Yetkazib berishni rasmiylashtirish",
        kicker: "Samarqand bo'ylab yetkazib berish",
        subtitle: "Xaritada nuqtani tanlang, biz masofa va yetkazib berish narxini darhol hisoblaymiz.",
        authRequired: "Buyurtma berish uchun tizimga kiring.",
        addressTitle: "Yetkazib berish manzili",
        addressSubtitle: "Kuryer sizni tez topishi uchun manzil va telefonni kiriting.",
        city: "Shahar",
        street: "Ko'cha",
        house: "Uy",
        apartment: "Xonadon",
        phone: "Telefon",
        payment: "To'lov",
        mapTitle: "Xaritadagi nuqta",
        mapSubtitle: "Samarqand xaritasiga bosib, yetkazib berish nuqtasini tanlang.",
        mapRulesTitle: "Yetkazib berish qoidalari",
        mapRuleFree: "{{distance}} km gacha bepul.",
        mapRulePaid: "Undan keyin qat'iy narx {{fee}}.",
        pointSelected: "Nuqta tanlandi",
        pickPoint: "Nuqtani tanlang",
        pointRequired: "Avval xaritada yetkazib berish nuqtasini tanlang.",
        summaryTitle: "Buyurtma xulosasi",
        summarySubtitle: "Yakuniy narx avtomatik yangilanadi.",
        itemsTotal: "Mahsulotlar",
        distance: "Masofa",
        deliveryFee: "Yetkazib berish",
        grandTotal: "To'lov jami",
        noteTitle: "Buyurtma izohi",
        note: "Izoh",
        cash: "Naqd",
        card: "Karta",
        submit: "Buyurtmani tasdiqlash",
        success: "Buyurtma muvaffaqiyatli yaratildi"
      },
      auth: {
        loginTitle: "Kirish",
        registerTitle: "Ro'yxatdan o'tish",
        name: "Ism",
        email: "Email",
        password: "Parol",
        phone: "Telefon",
        submitLogin: "Kirish",
        submitRegister: "Hisob yaratish"
      },
      orders: {
        title: "Buyurtmalarim",
        noOrders: "Hali buyurtmalar yo'q",
        status: "Holat",
        created: "Yaratilgan",
        distance: "Masofa",
        deliveryFee: "Yetkazib berish"
      },
      status: {
        pending: "Yangi",
        confirmed: "Tasdiqlandi",
        packed: "Yig'ildi",
        on_the_way: "Yo'lda",
        delivered: "Yetkazildi",
        cancelled: "Bekor qilindi"
      }
    }
  },
  en: {
    translation: {
      brand: "Green Basket",
      nav: {
        home: "Home",
        cart: "Cart",
        orders: "My orders",
        login: "Login",
        register: "Register",
        logout: "Logout"
      },
      common: {
        search: "Search",
        category: "Category",
        all: "All",
        loading: "Loading...",
        save: "Save",
        checkout: "Checkout",
        addToCart: "Add to cart",
        empty: "Empty",
        total: "Total",
        qty: "Qty"
      },
      home: {
        title: "Fresh groceries with delivery",
        subtitle: "Order online and get groceries delivered to your door.",
        noProducts: "No products found"
      },
      cart: {
        title: "Cart",
        empty: "Your cart is empty",
        toCheckout: "Proceed to checkout"
      },
      checkout: {
        title: "Delivery checkout",
        kicker: "Delivery in Samarkand",
        subtitle: "Pick a point on the map and we will instantly calculate distance and delivery price.",
        authRequired: "Please log in before placing an order.",
        addressTitle: "Delivery address",
        addressSubtitle: "Leave the address and phone number so the courier can find you quickly.",
        city: "City",
        street: "Street",
        house: "House",
        apartment: "Apartment",
        phone: "Phone",
        payment: "Payment",
        mapTitle: "Map point",
        mapSubtitle: "Click on the Samarkand map and choose the delivery point.",
        mapRulesTitle: "Delivery rules",
        mapRuleFree: "Delivery is free up to {{distance}} km.",
        mapRulePaid: "After that the fixed fee is {{fee}}.",
        pointSelected: "Point selected",
        pickPoint: "Choose a point",
        pointRequired: "Please choose a delivery point on the map first.",
        summaryTitle: "Order summary",
        summarySubtitle: "The final amount updates automatically.",
        itemsTotal: "Items",
        distance: "Distance",
        deliveryFee: "Delivery",
        grandTotal: "Payable total",
        noteTitle: "Order note",
        note: "Note",
        cash: "Cash",
        card: "Card",
        submit: "Confirm order",
        success: "Order created successfully"
      },
      auth: {
        loginTitle: "Login",
        registerTitle: "Register",
        name: "Name",
        email: "Email",
        password: "Password",
        phone: "Phone",
        submitLogin: "Login",
        submitRegister: "Create account"
      },
      orders: {
        title: "My orders",
        noOrders: "No orders yet",
        status: "Status",
        created: "Created",
        distance: "Distance",
        deliveryFee: "Delivery"
      },
      status: {
        pending: "Pending",
        confirmed: "Confirmed",
        packed: "Packed",
        on_the_way: "On the way",
        delivered: "Delivered",
        cancelled: "Cancelled"
      }
    }
  }
};

i18n.use(initReactI18next).init({
  resources,
  lng: savedLanguage,
  fallbackLng: "en",
  interpolation: {
    escapeValue: false
  }
});

export default i18n;
