import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import ZaraHomePage from "../pages/ZaraHomePage";
import ZaraCategoryPage from "../pages/ZaraCategoryPage";
import ZaraProductPage from "../pages/ZaraProductPage";
import ZaraCartPage from "../pages/ZaraCartPage";
import ZaraCheckoutPage from "../pages/ZaraCheckoutPage";

const homePage = new ZaraHomePage();
const categoryPage = new ZaraCategoryPage();
const productPage = new ZaraProductPage();
const cartPage = new ZaraCartPage();
const checkoutPage = new ZaraCheckoutPage();

Given("Kullanici Zara ana sayfasina gider", () => {
  homePage.visit();
});

Given("Kullanici cerezleri reddeder", () => {
  homePage.rejectCookies();
});

When("Kullanici hamburger menuye tiklar", () => {
  homePage.openHamburgerMenu();
});

When("Kullanici Kadin kategorisini secer", () => {
  homePage.selectWomenCategory();
});

When("Kullanici Tisort kategorisine gider", () => {
  categoryPage.selectTshirtCategory();
});

When("Kullanici {string} urununu secer", (productName) => {
  categoryPage.selectProduct(productName);
});

When("Kullanici S bedenini secer", () => {
  productPage.selectSize("S");
});

When("Kullanici urunu sepete ekler", () => {
  productPage.addToCart();
});

When("Kullanici alisveris sepetini gorur", () => {
  cartPage.viewCart();
});

When("Kullanici misafir olarak satin alma adimina devam eder", () => {
  cartPage.continueAsGuest();
});

Then("Kullanici odeme adiminda oldugunu gorur", () => {
  checkoutPage.verifyOnPaymentPage();
});