import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  StatusBar,
  TextInput,
  ScrollView,
} from "react-native";

import FontAwesome5 from "@expo/vector-icons/FontAwesome5";

type FoodType = "Pizza" | "Burger";

type CartItem = {
  id: string;
  name: string;
  price: number;
  image: any;
  quantity: number;
};

type PaymentMethod = "card" | "upi" | "cash";

type ProfileMenu =
  | "Orders"
  | "Addresses"
  | "Payments";

export default function HomeScreen() {
  const [page, setPage] = useState(0);
  const [isLogin, setIsLogin] = useState(true);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [orderTab, setOrderTab] = useState("active");
  const [selectedCategory, setSelectedCategory] =
    useState("Pizza");

  const [selectedFood, setSelectedFood] =
    useState<FoodType>("Pizza");

  const [isFavourite, setIsFavourite] =
    useState(false);

  const [quantity, setQuantity] = useState(1);

  const [selectedAction, setSelectedAction] =
    useState<"order" | "cart" | null>(null);

  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>("card");

  const [cartItems, setCartItems] =
    useState<CartItem[]>([]);

  const [paymentSuccessAction, setPaymentSuccessAction] =
    useState<"track" | "home" | null>(null);

  // =========================================================
  // PROFILE MENU
  // =========================================================

  const [profileMenu, setProfileMenu] =
    useState<ProfileMenu>("Orders");

  // =========================================================
  // ADD ITEM TO CART
  // =========================================================

  const addToCart = (
    food: FoodType,
    qty: number = 1
  ) => {
    const isPizza = food === "Pizza";

    const newItem: CartItem = {
      id: food.toLowerCase(),
      name: isPizza
        ? "Margherita Pizza"
        : "Classic Burger",
      price: 12.99,
      image: isPizza
        ? require("../../assets/pizza.png")
        : require("../../assets/burger.png"),
      quantity: qty,
    };

    setCartItems((currentItems) => {
      const existing = currentItems.find(
        (item) => item.id === newItem.id
      );

      if (existing) {
        return currentItems.map((item) =>
          item.id === newItem.id
            ? {
                ...item,
                quantity: item.quantity + qty,
              }
            : item
        );
      }

      return [...currentItems, newItem];
    });
  };

  // =========================================================
  // UPDATE CART QUANTITY
  // =========================================================

  const increaseQuantity = (id: string) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    );
  };

  const decreaseQuantity = (id: string) => {
    setCartItems((items) =>
      items
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // =========================================================
  // FOOD HOME PAGE
  // =========================================================

  if (page === 5) {
    return (
      <View style={styles.foodHome}>
        <StatusBar barStyle="dark-content" />

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={
            styles.foodHomeContent
          }
        >
          {/* DELIVERY */}

          <View style={styles.deliverySection}>
            <Text style={styles.deliverText}>
              Deliver to
            </Text>

            <View style={styles.locationRow}>
              <View
                style={styles.locationIconCircle}
              >
                <FontAwesome5
                  name="map-marker-alt"
                  size={14}
                  color="#FFFFFF"
                />
              </View>

              <Text style={styles.addressText}>
                123-Main St
              </Text>
            </View>

            {/* SEARCH */}

            <View
              style={styles.searchContainer}
            >
              <FontAwesome5
                name="search"
                size={18}
                color="#000000"
              />

              <TextInput
                style={styles.searchInput}
                placeholder="Search restaurant for cuisines"
                placeholderTextColor="#777777"
              />
            </View>
          </View>

          {/* SPECIAL OFFER */}

          <View style={styles.offerBox}>
            <Text style={styles.offerSmall}>
              Special offer
            </Text>

            <Text style={styles.offerTitle}>
              Get 50% OFF
            </Text>

            <Text style={styles.offerMessage}>
              Only your first order above $20
            </Text>

            <TouchableOpacity
              style={styles.orderNowButton}
              onPress={() => {
                setSelectedFood("Pizza");
                setQuantity(1);
                setSelectedAction(null);
                setPage(9);
              }}
            >
              <Text
                style={styles.orderNowText}
              >
                Order Now
              </Text>
            </TouchableOpacity>
          </View>

          {/* CATEGORIES */}

          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>
              Categories
            </Text>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={
                styles.categoryScroll
              }
            >
              <TouchableOpacity
                style={styles.categoryItem}
                onPress={() =>
                  setSelectedCategory("Pizza")
                }
              >
                <Image
                  source={require("../../assets/pizza1.png")}
                  style={[
                    styles.categoryImage,
                    selectedCategory === "Pizza" &&
                      styles.selectedCategoryImage,
                  ]}
                  resizeMode="cover"
                />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.categoryItem}
                onPress={() =>
                  setSelectedCategory("Burger")
                }
              >
                <Image
                  source={require("../../assets/burger1.png")}
                  style={[
                    styles.categoryImage,
                    selectedCategory === "Burger" &&
                      styles.selectedCategoryImage,
                  ]}
                  resizeMode="cover"
                />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.categoryItem}
                onPress={() =>
                  setSelectedCategory("Rice")
                }
              >
                <Image
                  source={require("../../assets/rice1.png")}
                  style={[
                    styles.categoryImage,
                    selectedCategory === "Rice" &&
                      styles.selectedCategoryImage,
                  ]}
                  resizeMode="cover"
                />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.categoryItem}
                onPress={() =>
                  setSelectedCategory("Ice Cream")
                }
              >
                <Image
                  source={require("../../assets/icecream1.png")}
                  style={[
                    styles.categoryImage,
                    selectedCategory === "Ice Cream" &&
                      styles.selectedCategoryImage,
                  ]}
                  resizeMode="cover"
                />
              </TouchableOpacity>
            </ScrollView>
          </View>

          {/* SCROLL LINE */}

          <View
            style={styles.scrollLineContainer}
          >
            <View style={styles.scrollLine} />
          </View>

          {/* POPULAR ITEMS */}

          <View style={styles.sectionContainer}>
            <Text style={styles.popularTitle}>
              Popular Items
            </Text>

            {/* PIZZA */}

            <TouchableOpacity
              style={styles.foodCard}
              onPress={() => {
                setSelectedFood("Pizza");
                setQuantity(1);
                setSelectedAction(null);
                setIsFavourite(false);
                setPage(9);
              }}
            >
              <Image
                source={require("../../assets/pizza.png")}
                style={styles.foodImage}
                resizeMode="cover"
              />

              <View style={styles.foodInfo}>
                <Text style={styles.foodName}>
                  Margherita Pizza
                </Text>

                <Text
                  style={styles.foodDescription}
                >
                  Fresh mozzarella, tomato sauce, basil
                </Text>

                <Text style={styles.foodPrice}>
                  $12.99
                </Text>
              </View>
            </TouchableOpacity>

            {/* BURGER */}

            <TouchableOpacity
              style={styles.foodCard}
              onPress={() => {
                setSelectedFood("Burger");
                setQuantity(1);
                setSelectedAction(null);
                setIsFavourite(false);
                setPage(9);
              }}
            >
              <Image
                source={require("../../assets/burger.png")}
                style={styles.foodImage}
                resizeMode="cover"
              />

              <View style={styles.foodInfo}>
                <Text style={styles.foodName}>
                  Classic Burger
                </Text>

                <Text
                  style={styles.foodDescription}
                >
                  Juicy burger with fresh ingredients
                </Text>

                <Text style={styles.foodPrice}>
                  $12.99
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        </ScrollView>

        <BottomNavigation
          page={page}
          setPage={setPage}
          cartCount={cartItems.length}
        />
      </View>
    );
  }

  // =========================================================
  // FOOD DETAILS PAGE
  // =========================================================

  if (page === 9) {
    const isPizza = selectedFood === "Pizza";

    const foodName = isPizza
      ? "Margherita Pizza"
      : "Classic Burger";

    const foodImage = isPizza
      ? require("../../assets/pizza.png")
      : require("../../assets/burger.png");

    const foodDescription = isPizza
      ? "Fresh mozzarella, tomato sauce, basil and delicious toppings on a crispy golden crust."
      : "Juicy beef patty, melted cheddar, crisp lettuce, ripe tomato, and tangy pickles on a toasted sesame bun.";

    return (
      <View style={styles.detailsPage}>
        <StatusBar barStyle="dark-content" />

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={
            styles.detailsContent
          }
        >
          <View
            style={styles.detailsImageContainer}
          >
            <Image
              source={foodImage}
              style={styles.detailsImage}
              resizeMode="cover"
            />

            <TouchableOpacity
              style={styles.detailsBackButton}
              onPress={() => setPage(5)}
            >
              <Text
                style={styles.detailsBackArrow}
              >
                ←
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.favoriteButton}
              onPress={() =>
                setIsFavourite(!isFavourite)
              }
            >
              <FontAwesome5
                name="heart"
                size={21}
                color={
                  isFavourite
                    ? "#FB5203"
                    : "#222222"
                }
                solid={isFavourite}
              />
            </TouchableOpacity>
          </View>

          <View
            style={styles.detailsWhiteBox}
          >
            <Text
              style={styles.detailsFoodName}
            >
              {foodName}
            </Text>

            <Text
              style={styles.detailsDescription}
            >
              {foodDescription}
            </Text>

            {/* RATING */}

            <View style={styles.ratingRow}>
              <Text
                style={styles.ratingNumber}
              >
                4.5
              </Text>

              <View style={styles.starsRow}>
                {[1, 2, 3, 4].map((star) => (
                  <FontAwesome5
                    key={star}
                    name="star"
                    size={15}
                    color="#FB5203"
                    solid
                  />
                ))}

                <FontAwesome5
                  name="star-half-alt"
                  size={15}
                  color="#FB5203"
                  solid
                />
              </View>

              <Text style={styles.reviewText}>
                120 reviews
              </Text>
            </View>

            {/* RATING BREAKDOWN */}

            <View
              style={styles.ratingBreakdown}
            >
              <RatingBar
                number="5"
                percentage="40%"
                width="40%"
              />

              <RatingBar
                number="4"
                percentage="30%"
                width="30%"
              />

              <RatingBar
                number="3"
                percentage="15%"
                width="15%"
              />

              <RatingBar
                number="2"
                percentage="10%"
                width="10%"
              />

              <RatingBar
                number="1"
                percentage="5%"
                width="5%"
              />
            </View>

            {/* PRICE */}

            <Text style={styles.priceLabel}>
              Price
            </Text>

            <Text style={styles.detailsPrice}>
              $12.99
            </Text>

            {/* QUANTITY */}

            <Text style={styles.quantityLabel}>
              Quantity
            </Text>

            <View style={styles.quantityRow}>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() => {
                  if (quantity > 1) {
                    setQuantity(quantity - 1);
                  }
                }}
              >
                <Text
                  style={
                    styles.quantityButtonText
                  }
                >
                  −
                </Text>
              </TouchableOpacity>

              <View
                style={
                  styles.quantityNumberBox
                }
              >
                <Text
                  style={styles.quantityNumber}
                >
                  {quantity}
                </Text>
              </View>

              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() =>
                  setQuantity(quantity + 1)
                }
              >
                <Text
                  style={
                    styles.quantityButtonText
                  }
                >
                  +
                </Text>
              </TouchableOpacity>
            </View>

            {/* ORDER NOW */}

            <TouchableOpacity
              style={[
                styles.detailsActionButton,
                selectedAction === "order" &&
                  styles.selectedActionButton,
              ]}
              onPress={() => {
                setSelectedAction("order");

                addToCart(
                  selectedFood,
                  quantity
                );

                setPage(10);
              }}
            >
              <Text
                style={[
                  styles.detailsActionText,
                  selectedAction === "order" &&
                    styles.selectedActionText,
                ]}
              >
                Order Now
              </Text>
            </TouchableOpacity>

            {/* ADD TO CART */}

            <TouchableOpacity
              style={[
                styles.detailsActionButton,
                selectedAction === "cart" &&
                  styles.selectedActionButton,
              ]}
              onPress={() => {
                setSelectedAction("cart");

                addToCart(
                  selectedFood,
                  quantity
                );

                setPage(10);
              }}
            >
              <Text
                style={[
                  styles.detailsActionText,
                  selectedAction === "cart" &&
                    styles.selectedActionText,
                ]}
              >
                Add to Cart
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    );
  }

  // =========================================================
  // CART PAGE
  // =========================================================

  if (page === 10) {
    return (
      <View style={styles.cartPage}>
        <StatusBar barStyle="dark-content" />

        <View style={styles.cartHeader}>
          <TouchableOpacity
            style={styles.cartBackButton}
            onPress={() => setPage(5)}
          >
            <Text
              style={styles.cartBackArrow}
            >
              ←
            </Text>
          </TouchableOpacity>

          <Text style={styles.cartTitle}>
            Cart
          </Text>

          <View
            style={styles.cartHeaderSpace}
          />
        </View>

        {cartItems.length === 0 ? (
          <View style={styles.emptyCartPage}>
            <Image
              source={require("../../assets/cart.png")}
              style={styles.emptyCartImage}
              resizeMode="contain"
            />

            <Text
              style={styles.emptyCartTitle}
            >
              Your Cart is Empty
            </Text>

            <Text
              style={styles.emptyCartMessage}
            >
              Add items to start ordering
            </Text>
          </View>
        ) : (
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={
              styles.cartList
            }
          >
            {cartItems.map((item) => (
              <View
                key={item.id}
                style={styles.cartItemCard}
              >
                <Image
                  source={item.image}
                  style={styles.cartItemImage}
                  resizeMode="cover"
                />

                <View
                  style={styles.cartItemInfo}
                >
                  <Text
                    style={styles.cartItemName}
                  >
                    {item.name}
                  </Text>

                  <Text
                    style={styles.cartItemPrice}
                  >
                    ${item.price.toFixed(2)}
                  </Text>

                  <View
                    style={styles.cartQuantityRow}
                  >
                    <TouchableOpacity
                      style={
                        styles.cartQuantityButton
                      }
                      onPress={() =>
                        decreaseQuantity(
                          item.id
                        )
                      }
                    >
                      <Text
                        style={
                          styles.cartQuantityButtonText
                        }
                      >
                        −
                      </Text>
                    </TouchableOpacity>

                    <View
                      style={
                        styles.cartQuantityNumberBox
                      }
                    >
                      <Text
                        style={
                          styles.cartQuantityNumber
                        }
                      >
                        {item.quantity}
                      </Text>
                    </View>

                    <TouchableOpacity
                      style={
                        styles.cartQuantityButton
                      }
                      onPress={() =>
                        increaseQuantity(
                          item.id
                        )
                      }
                    >
                      <Text
                        style={
                          styles.cartQuantityButtonText
                        }
                      >
                        +
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            ))}
          </ScrollView>
        )}

        {cartItems.length > 0 && (
          <TouchableOpacity
            style={styles.checkoutButton}
            onPress={() => setPage(11)}
          >
            <Text
              style={styles.checkoutButtonText}
            >
              Checkout
            </Text>
          </TouchableOpacity>
        )}

        <BottomNavigation
          page={page}
          setPage={setPage}
          cartCount={cartItems.length}
        />
      </View>
    );
  }

  // =========================================================
  // CHECKOUT / PAYMENT PAGE
  // =========================================================

  if (page === 11) {
    return (
      <View style={styles.checkoutPage}>
        <StatusBar barStyle="dark-content" />

        <View style={styles.checkoutHeader}>
          <TouchableOpacity
            style={
              styles.checkoutBackButton
            }
            onPress={() => setPage(10)}
          >
            <Text
              style={styles.checkoutBackArrow}
            >
              ←
            </Text>
          </TouchableOpacity>

          <Text style={styles.checkoutTitle}>
            Checkout
          </Text>

          <View
            style={styles.checkoutHeaderSpace}
          />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={
            styles.checkoutContent
          }
        >
          {/* DELIVERY */}

          <View
            style={styles.deliveryInfoSection}
          >
            <View
              style={styles.deliveryTextSection}
            >
              <Text
                style={
                  styles.checkoutSectionTitle
                }
              >
                Delivery
              </Text>

              <Text
                style={styles.checkoutAddress}
              >
                123 Elm Street, Apt 4B
              </Text>

              <Text
                style={styles.checkoutCity}
              >
                New York, NY 10001
              </Text>
            </View>

            <Image
              source={require("../../assets/address.png")}
              style={styles.addressImage}
              resizeMode="contain"
            />
          </View>

          {/* ORDER SUMMARY */}

          <View
            style={styles.orderSummarySection}
          >
            <Text
              style={
                styles.checkoutSectionTitle
              }
            >
              Order Summary
            </Text>

            {cartItems.map((item) => (
              <View
                key={item.id}
                style={styles.checkoutItemRow}
              >
                <Text
                  style={
                    styles.checkoutItemName
                  }
                >
                  {item.name} × {item.quantity}
                </Text>

                <Text
                  style={
                    styles.checkoutItemPrice
                  }
                >
                  $
                  {(
                    item.price *
                    item.quantity
                  ).toFixed(2)}
                </Text>
              </View>
            ))}
          </View>

          {/* DELIVERY TIME */}

          <View
            style={styles.deliveryTimeSection}
          >
            <Image
              source={require("../../assets/time.png")}
              style={styles.timeImage}
              resizeMode="contain"
            />

            <View
              style={styles.timeTextSection}
            >
              <Text
                style={styles.deliveryTime}
              >
                25-35 min
              </Text>

              <Text
                style={
                  styles.deliveryTimeMessage
                }
              >
                Estimated delivery time
              </Text>
            </View>
          </View>

          {/* PAYMENT METHOD */}

          <View style={styles.paymentSection}>
            <Text
              style={styles.paymentSectionTitle}
            >
              Payment Method
            </Text>

            {/* CARD */}

            <TouchableOpacity
              style={[
                styles.paymentMethodCard,
                paymentMethod === "card" &&
                  styles.selectedPaymentMethod,
              ]}
              onPress={() =>
                setPaymentMethod("card")
              }
            >
              <View
                style={
                  styles.paymentTextContainer
                }
              >
                <Text
                  style={
                    styles.paymentMethodTitle
                  }
                >
                  Card
                </Text>

                <Text
                  style={
                    styles.paymentMethodSubtitle
                  }
                >
                  Add a new card
                </Text>
              </View>

              <Image
                source={require("../../assets/card.png")}
                style={styles.paymentImage}
                resizeMode="contain"
              />

              {paymentMethod === "card" && (
                <View
                  style={styles.selectedCircle}
                >
                  <Text
                    style={styles.selectedCheck}
                  >
                    ✓
                  </Text>
                </View>
              )}
            </TouchableOpacity>

            {/* UPI */}

            <TouchableOpacity
              style={[
                styles.paymentMethodCard,
                paymentMethod === "upi" &&
                  styles.selectedPaymentMethod,
              ]}
              onPress={() =>
                setPaymentMethod("upi")
              }
            >
              <View
                style={
                  styles.paymentTextContainer
                }
              >
                <Text
                  style={
                    styles.paymentMethodTitle
                  }
                >
                  UPI
                </Text>

                <Text
                  style={
                    styles.paymentMethodSubtitle
                  }
                >
                  Pay with UPI
                </Text>
              </View>

              <Image
                source={require("../../assets/upi.png")}
                style={styles.paymentImage}
                resizeMode="contain"
              />

              {paymentMethod === "upi" && (
                <View
                  style={styles.selectedCircle}
                >
                  <Text
                    style={styles.selectedCheck}
                  >
                    ✓
                  </Text>
                </View>
              )}
            </TouchableOpacity>

            {/* CASH */}

            <TouchableOpacity
              style={[
                styles.paymentMethodCard,
                paymentMethod === "cash" &&
                  styles.selectedPaymentMethod,
              ]}
              onPress={() =>
                setPaymentMethod("cash")
              }
            >
              <View
                style={
                  styles.paymentTextContainer
                }
              >
                <Text
                  style={
                    styles.paymentMethodTitle
                  }
                >
                  Cash on Delivery
                </Text>

                <Text
                  style={
                    styles.paymentMethodSubtitle
                  }
                >
                  Pay with cash
                </Text>
              </View>

              <Image
                source={require("../../assets/cash.png")}
                style={styles.paymentImage}
                resizeMode="contain"
              />

              {paymentMethod === "cash" && (
                <View
                  style={styles.selectedCircle}
                >
                  <Text
                    style={styles.selectedCheck}
                  >
                    ✓
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          </View>
        </ScrollView>

        <TouchableOpacity
          style={styles.payNowButton}
          onPress={() => {
            setPaymentSuccessAction(null);
            setPage(12);
          }}
        >
          <Text
            style={styles.payNowButtonText}
          >
            Pay Now
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  // =========================================================
  // PAYMENT SUCCESSFUL PAGE
  // =========================================================

  if (page === 12) {
    return (
      <View
        style={styles.paymentSuccessPage}
      >
        <StatusBar barStyle="dark-content" />

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={
            styles.paymentSuccessContent
          }
        >
          <Image
            source={require("../../assets/eating-icon.png")}
            style={
              styles.paymentSuccessImage
            }
            resizeMode="contain"
          />

          <Text
            style={styles.paymentSuccessTitle}
          >
            Payment Successful
          </Text>

          <Text
            style={styles.paymentSuccessMessage}
          >
            Your order has been placed successfully. You can{"\n"}
            track your order status in the app.
          </Text>

          <View
            style={styles.orderIdBox}
          >
            <Text
              style={styles.orderIdLabel}
            >
              Order ID
            </Text>

            <Text
              style={styles.orderIdNumber}
            >
              1234567890
            </Text>
          </View>

          <TouchableOpacity
            style={[
              styles.successActionButton,
              paymentSuccessAction ===
                "track" &&
                styles.successActionButtonSelected,
            ]}
            onPress={() => {
              setPaymentSuccessAction(
                "track"
              );
              setPage(6);
            }}
          >
            <Text
              style={[
                styles.successActionText,
                paymentSuccessAction ===
                  "track" &&
                  styles.successActionTextSelected,
              ]}
            >
              Track Order
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.successActionButton,
              paymentSuccessAction ===
                "home" &&
                styles.successActionButtonSelected,
            ]}
            onPress={() => {
              setPaymentSuccessAction(
                "home"
              );
              setPage(5);
            }}
          >
            <Text
              style={[
                styles.successActionText,
                paymentSuccessAction ===
                  "home" &&
                  styles.successActionTextSelected,
              ]}
            >
              Back to Home
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    );
  }

  // =========================================================
  // ORDERS PAGE
  // =========================================================

  if (page === 6) {
    return (
      <View style={styles.orderPage}>
        <StatusBar barStyle="dark-content" />

        <View style={styles.orderHeader}>
          <Text style={styles.orderTitle}>
            Orders
          </Text>

          <Text style={styles.orderSubtitle}>
            Track your orders
          </Text>
        </View>

        <View style={styles.orderTabs}>
          <TouchableOpacity
            style={[
              styles.orderTabButton,
              orderTab === "active" &&
                styles.orderTabSelected,
            ]}
            onPress={() =>
              setOrderTab("active")
            }
          >
            <Text
              style={[
                styles.orderTabText,
                orderTab === "active" &&
                  styles.orderTabSelectedText,
              ]}
            >
              Active (2)
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.orderTabButton,
              orderTab === "past" &&
                styles.orderTabSelected,
            ]}
            onPress={() =>
              setOrderTab("past")
            }
          >
            <Text
              style={[
                styles.orderTabText,
                orderTab === "past" &&
                  styles.orderTabSelectedText,
              ]}
            >
              Past (2)
            </Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={
            styles.ordersList
          }
        >
          {orderTab === "active" && (
            <>
              <View style={styles.orderCard}>
                <Image
                  source={require("../../assets/pizza.png")}
                  style={styles.orderImage}
                  resizeMode="cover"
                />

                <View style={styles.orderInfo}>
                  <Text
                    style={styles.restaurantName}
                  >
                    Pizza Palace
                  </Text>

                  <Text
                    style={styles.orderPrice}
                  >
                    $21.98
                  </Text>

                  <Text
                    style={styles.orderFood}
                  >
                    Margherita pizza, caesar salad
                  </Text>

                  <Text
                    style={styles.orderTime}
                  >
                    Today 2:30PM
                  </Text>

                  <View
                    style={
                      styles.statusTrackRow
                    }
                  >
                    <FontAwesome5
                      name="truck"
                      size={15}
                      color="#FB5203"
                    />

                    <Text
                      style={styles.onWayText}
                    >
                      On the way
                    </Text>

                    <FontAwesome5
                      name="clock"
                      size={14}
                      color="#000000"
                      style={
                        styles.statusClock
                      }
                    />

                    <Text
                      style={styles.minutesText}
                    >
                      15 min
                    </Text>

                    <TouchableOpacity>
                      <Text
                        style={styles.trackText}
                      >
                        Track
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>

              <View style={styles.orderCard}>
                <Image
                  source={require("../../assets/burger.png")}
                  style={styles.orderImage}
                  resizeMode="cover"
                />

                <View style={styles.orderInfo}>
                  <Text
                    style={styles.restaurantName}
                  >
                    Burger House
                  </Text>

                  <Text
                    style={styles.orderPrice}
                  >
                    $18.50
                  </Text>

                  <Text
                    style={styles.orderFood}
                  >
                    Classic Burger, fries, Cola
                  </Text>

                  <Text
                    style={styles.orderTime}
                  >
                    Today 1:45PM
                  </Text>

                  <View
                    style={
                      styles.statusTrackRow
                    }
                  >
                    <FontAwesome5
                      name="truck"
                      size={15}
                      color="#FB5203"
                    />

                    <Text
                      style={styles.onWayText}
                    >
                      On the way
                    </Text>

                    <FontAwesome5
                      name="clock"
                      size={14}
                      color="#000000"
                      style={
                        styles.statusClock
                      }
                    />

                    <Text
                      style={styles.minutesText}
                    >
                      15 min
                    </Text>

                    <TouchableOpacity>
                      <Text
                        style={styles.trackText}
                      >
                        Track
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </>
          )}

          {orderTab === "past" && (
            <>
              <View style={styles.orderCard}>
                <Image
                  source={require("../../assets/sushi.png")}
                  style={styles.orderImage}
                  resizeMode="cover"
                />

                <View style={styles.orderInfo}>
                  <Text
                    style={styles.restaurantName}
                  >
                    Sushi Combo
                  </Text>

                  <Text
                    style={styles.orderPrice}
                  >
                    $21.98
                  </Text>

                  <Text
                    style={styles.orderFood}
                  >
                    Sushi rolls, Moraco salad
                  </Text>

                  <Text
                    style={styles.orderTime}
                  >
                    Nov 12, 1:45PM
                  </Text>

                  <View
                    style={styles.deliveredRow}
                  >
                    <View
                      style={
                        styles.doubleTickBox
                      }
                    >
                      <Text
                        style={styles.doubleTick}
                      >
                        ✓✓
                      </Text>
                    </View>

                    <Text
                      style={
                        styles.deliveredText
                      }
                    >
                      Delivered
                    </Text>

                    <TouchableOpacity>
                      <Text
                        style={styles.reorderText}
                      >
                        Reorder
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>

              <View style={styles.orderCard}>
                <Image
                  source={require("../../assets/veg-salad.png")}
                  style={styles.orderImage}
                  resizeMode="cover"
                />

                <View style={styles.orderInfo}>
                  <Text
                    style={styles.restaurantName}
                  >
                    Veg Salad
                  </Text>

                  <Text
                    style={styles.orderPrice}
                  >
                    $18.50
                  </Text>

                  <Text
                    style={styles.orderFood}
                  >
                    Quinoa bowl, Green smoothie
                  </Text>

                  <Text
                    style={styles.orderTime}
                  >
                    Nov 12, 1:45PM
                  </Text>

                  <View
                    style={styles.deliveredRow}
                  >
                    <View
                      style={
                        styles.doubleTickBox
                      }
                    >
                      <Text
                        style={styles.doubleTick}
                      >
                        ✓✓
                      </Text>
                    </View>

                    <Text
                      style={
                        styles.deliveredText
                      }
                    >
                      Delivered
                    </Text>

                    <TouchableOpacity>
                      <Text
                        style={styles.reorderText}
                      >
                        Reorder
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </>
          )}
        </ScrollView>

        <BottomNavigation
          page={page}
          setPage={setPage}
          cartCount={cartItems.length}
        />
      </View>
    );
  }

  // =========================================================
  // CHAT PAGE
  // =========================================================

  if (page === 7) {
    return (
      <View style={styles.chatPage}>
        <StatusBar barStyle="dark-content" />

        <View style={styles.chatHeader}>
          <Text style={styles.chatTitle}>
            Chats
          </Text>
        </View>

        <View
          style={styles.emptyCartContainer}
        >
          <View style={styles.bagCircle}>
            <FontAwesome5
              name="shopping-bag"
              size={42}
              color="#FB5203"
            />
          </View>

          <Text
            style={styles.emptyCartTitle}
          >
            Your Cart is Empty
          </Text>

          <Text
            style={styles.emptyCartMessage}
          >
            Add items from a restaurants
          </Text>

          <Text
            style={styles.emptyCartMessage}
          >
            to start ordering
          </Text>
        </View>

        <BottomNavigation
          page={page}
          setPage={setPage}
          cartCount={cartItems.length}
        />
      </View>
    );
  }

  // =========================================================
  // PROFILE PAGE
  // =========================================================

  if (page === 8) {
    return (
      <View style={styles.profilePage}>
        <StatusBar barStyle="light-content" />

        <View
          style={styles.profileMainBox}
        >
          {/* ORANGE TOP SECTION */}

          <View
            style={styles.profileOrangeSection}
          >
            <Text
              style={styles.profileTitle}
            >
              Profile
            </Text>

            <Text
              style={styles.profileMessage}
            >
              Manage Your Account
            </Text>
          </View>

          {/* WHITE LOWER SECTION */}

          <View
            style={styles.profileWhiteSection}
          >
            {/* PROFILE IMAGE */}

            <View
              style={styles.profileImageCircle}
            >
              <Image
                source={require("../../assets/profile.png")}
                style={styles.profileImage}
                resizeMode="cover"
              />
            </View>

            {/* NAME */}

            <Text style={styles.profileName}>
              Jeon
            </Text>

            {/* EMAIL */}

            <Text
              style={styles.profileEmail}
            >
              Jeon912@gmail.com
            </Text>

            {/* PROFILE STATISTICS */}

            <View
              style={styles.profileStatsRow}
            >
              {/* ORDERS */}

              <View
                style={styles.profileStatItem}
              >
                <Text
                  style={
                    styles.profileStatNumber
                  }
                >
                  24
                </Text>

                <Text
                  style={
                    styles.profileStatLabel
                  }
                >
                  Orders
                </Text>
              </View>

              {/* FAVOURITES */}

              <View
                style={styles.profileStatItem}
              >
                <Text
                  style={
                    styles.profileStatNumber
                  }
                >
                  12
                </Text>

                <Text
                  style={
                    styles.profileStatLabel
                  }
                >
                  Favourites
                </Text>
              </View>

              {/* SENT */}

              <View
                style={styles.profileStatItem}
              >
                <Text
                  style={
                    styles.profileStatNumber
                  }
                >
                  420
                </Text>

                <Text
                  style={
                    styles.profileStatLabel
                  }
                >
                  Sent
                </Text>
              </View>
            </View>

            {/* PREMIUM MEMBER */}

            <View
              style={styles.premiumBadge}
            >
              <Text
                style={styles.premiumText}
              >
                Premium Member
              </Text>
            </View>

            {/* =================================================
                ORDERS / ADDRESSES / PAYMENTS
                ================================================= */}

            <View
              style={styles.profileMenuContainer}
            >
              {/* ORDERS */}

              <TouchableOpacity
                style={[
                  styles.profileMenuItem,
                  profileMenu === "Orders" &&
                    styles.profileMenuItemSelected,
                ]}
                onPress={() =>
                  setProfileMenu("Orders")
                }
              >
                <FontAwesome5
                  name="shopping-bag"
                  size={17}
                  color={
                    profileMenu === "Orders"
                      ? "#FB5203"
                      : "#777777"
                  }
                />

                <Text
                  style={[
                    styles.profileMenuText,
                    profileMenu === "Orders" &&
                      styles.profileMenuTextSelected,
                  ]}
                >
                  Orders
                </Text>
              </TouchableOpacity>

              {/* ADDRESSES */}

              <TouchableOpacity
                style={[
                  styles.profileMenuItem,
                  profileMenu === "Addresses" &&
                    styles.profileMenuItemSelected,
                ]}
                onPress={() =>
                  setProfileMenu("Addresses")
                }
              >
                <FontAwesome5
                  name="map-marker-alt"
                  size={17}
                  color={
                    profileMenu ===
                    "Addresses"
                      ? "#FB5203"
                      : "#777777"
                  }
                />

                <Text
                  style={[
                    styles.profileMenuText,
                    profileMenu ===
                      "Addresses" &&
                      styles.profileMenuTextSelected,
                  ]}
                >
                  Addresses
                </Text>
              </TouchableOpacity>

              {/* PAYMENTS */}

              <TouchableOpacity
                style={[
                  styles.profileMenuItem,
                  profileMenu === "Payments" &&
                    styles.profileMenuItemSelected,
                ]}
                onPress={() =>
                  setProfileMenu("Payments")
                }
              >
                <FontAwesome5
                  name="credit-card"
                  size={17}
                  color={
                    profileMenu === "Payments"
                      ? "#FB5203"
                      : "#777777"
                  }
                />

                <Text
                  style={[
                    styles.profileMenuText,
                    profileMenu === "Payments" &&
                      styles.profileMenuTextSelected,
                  ]}
                >
                  Payments
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* BOTTOM NAVIGATION */}

        <BottomNavigation
          page={page}
          setPage={setPage}
          cartCount={cartItems.length}
        />
      </View>
    );
  }

  // =========================================================
  // SPLASH
  // =========================================================

  if (page === 0) {
    return (
      <View style={styles.homeContainer}>
        <StatusBar barStyle="light-content" />

        <Image
          source={require("../../assets/eating-icon.png")}
          style={styles.homeImage}
          resizeMode="contain"
        />

        <Text style={styles.homeTitle}>
          Food Flow
        </Text>

        <Text style={styles.homeMessage}>
          Delicious Food,{"\n"}
          Delivered Fast
        </Text>

        <TouchableOpacity
          style={styles.homeButton}
          onPress={() => setPage(1)}
        >
          <Text
            style={styles.homeButtonText}
          >
            Get Started
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  // =========================================================
  // ONBOARDING
  // =========================================================

  const pages = [
    {
      title: "Discover Restaurants",
      message:
        "Find the best restaurants near you",
      image: require("../../assets/discover.png"),
    },
    {
      title: "Fresh & Quality Foods",
      message:
        "Enjoy fresh and delicious meals every day",
      image: require("../../assets/fresh-food.png"),
    },
    {
      title: "Fast Delivery",
      message:
        "Get your favorite food delivered quickly",
      image: require("../../assets/fast-delivery.png"),
    },
  ];

  // =========================================================
  // LOGIN / SIGNUP
  // =========================================================

  if (page === 4) {
    return (
      <View style={styles.loginContainer}>
        <StatusBar barStyle="dark-content" />

        <TouchableOpacity
          style={styles.loginBackButton}
          onPress={() => setPage(3)}
        >
          <Text
            style={styles.loginBackArrow}
          >
            ←
          </Text>
        </TouchableOpacity>

        <ScrollView
          contentContainerStyle={
            styles.loginScrollContent
          }
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <Image
            source={require("../../assets/eating-icon.png")}
            style={styles.loginImage}
            resizeMode="contain"
          />

          <Text
            style={styles.welcomeTitle}
          >
            Welcome to Food Flow
          </Text>

          <Text
            style={styles.welcomeMessage}
          >
            {isLogin
              ? "Login to continue ordering"
              : "Signup to start ordering"}
          </Text>

          <View
            style={styles.tabsContainer}
          >
            <TouchableOpacity
              style={[
                styles.tab,
                isLogin &&
                  styles.activeTab,
              ]}
              onPress={() =>
                setIsLogin(true)
              }
            >
              <Text
                style={[
                  styles.tabText,
                  isLogin &&
                    styles.activeTabText,
                ]}
              >
                Login
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.tab,
                !isLogin &&
                  styles.activeTab,
              ]}
              onPress={() =>
                setIsLogin(false)
              }
            >
              <Text
                style={[
                  styles.tabText,
                  !isLogin &&
                    styles.activeTabText,
                ]}
              >
                Signup
              </Text>
            </TouchableOpacity>
          </View>

          <View
            style={styles.formContainer}
          >
            <Text style={styles.inputLabel}>
              Email
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              placeholderTextColor="#999999"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />

            <Text style={styles.inputLabel}>
              Password
            </Text>

            <View
              style={
                styles.passwordContainer
              }
            >
              <TextInput
                style={
                  styles.passwordInput
                }
                placeholder="Enter your password"
                placeholderTextColor="#999999"
                secureTextEntry={
                  !showPassword
                }
                value={password}
                onChangeText={setPassword}
              />

              <TouchableOpacity
                style={styles.eyeButton}
                onPress={() =>
                  setShowPassword(
                    !showPassword
                  )
                }
              >
                <FontAwesome5
                  name={
                    showPassword
                      ? "eye-slash"
                      : "eye"
                  }
                  size={18}
                  color="#777777"
                />
              </TouchableOpacity>
            </View>

            {isLogin && (
              <TouchableOpacity
                style={styles.forgotButton}
              >
                <Text
                  style={styles.forgotText}
                >
                  Forgot Password?
                </Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity
              style={styles.orangeButton}
              onPress={() => setPage(5)}
            >
              <Text
                style={
                  styles.orangeButtonText
                }
              >
                {isLogin
                  ? "Login"
                  : "Signup"}
              </Text>
            </TouchableOpacity>

            <View
              style={styles.orContainer}
            >
              <View style={styles.line} />

              <Text
                style={styles.orText}
              >
                or continue with
              </Text>

              <View style={styles.line} />
            </View>

            <TouchableOpacity
              style={styles.socialButton}
            >
              <Image
                source={require("../../assets/google.png")}
                style={styles.socialImage}
                resizeMode="contain"
              />

              <Text
                style={styles.socialText}
              >
                Continue with Google
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.socialButton}
            >
              <Image
                source={require("../../assets/facebook.png")}
                style={styles.socialImage}
                resizeMode="contain"
              />

              <Text
                style={styles.socialText}
              >
                Continue with Facebook
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.socialButton}
            >
              <Image
                source={require("../../assets/apple.png")}
                style={styles.socialImage}
                resizeMode="contain"
              />

              <Text
                style={styles.socialText}
              >
                Continue with Apple
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    );
  }

  const currentPage = pages[page - 1];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <TouchableOpacity
        style={styles.backButton}
        onPress={() =>
          setPage(page - 1)
        }
      >
        <Text style={styles.backArrow}>
          ←
        </Text>
      </TouchableOpacity>

      <View style={styles.content}>
        <Image
          source={currentPage.image}
          style={styles.pageImage}
          resizeMode="contain"
        />

        <Text style={styles.title}>
          {currentPage.title}
        </Text>

        <Text style={styles.message}>
          {currentPage.message}
        </Text>
      </View>

      <View style={styles.bottom}>
        <View style={styles.dots}>
          {pages.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                page === index + 1 &&
                  styles.activeDot,
              ]}
            />
          ))}
        </View>

        <TouchableOpacity
          style={styles.nextButton}
          onPress={() => {
            if (page < 3) {
              setPage(page + 1);
            } else {
              setPage(4);
            }
          }}
        >
          <Text
            style={styles.nextText}
          >
            {page === 3
              ? "Get Started"
              : "Next"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// =========================================================
// BOTTOM NAVIGATION
// =========================================================

function BottomNavigation({
  page,
  setPage,
  cartCount,
}: {
  page: number;
  setPage: (page: number) => void;
  cartCount: number;
}) {
  return (
    <View style={styles.bottomNav}>
      {/* HOME */}

      <TouchableOpacity
        style={styles.navItem}
        onPress={() => setPage(5)}
      >
        <FontAwesome5
          name="home"
          size={21}
          color={
            page === 5
              ? "#FB5203"
              : "#777777"
          }
        />

        <Text
          style={
            page === 5
              ? styles.activeNavText
              : styles.navText
          }
        >
          Home
        </Text>
      </TouchableOpacity>

      {/* ORDERS */}

      <TouchableOpacity
        style={styles.navItem}
        onPress={() => setPage(6)}
      >
        <FontAwesome5
          name="clock"
          size={21}
          color={
            page === 6
              ? "#FB5203"
              : "#777777"
          }
        />

        <Text
          style={
            page === 6
              ? styles.activeNavText
              : styles.navText
          }
        >
          Order
        </Text>
      </TouchableOpacity>

      {/* CART */}

      <TouchableOpacity
        style={styles.navItem}
        onPress={() => setPage(10)}
      >
        <View style={styles.cartNavIcon}>
          <FontAwesome5
            name="shopping-cart"
            size={21}
            color={
              page === 10
                ? "#FB5203"
                : "#777777"
            }
          />

          {cartCount > 0 && (
            <View
              style={styles.cartBadge}
            >
              <Text
                style={styles.cartBadgeText}
              >
                {cartCount}
              </Text>
            </View>
          )}
        </View>

        <Text
          style={
            page === 10
              ? styles.activeNavText
              : styles.navText
          }
        >
          Cart
        </Text>
      </TouchableOpacity>

      {/* PROFILE */}

      <TouchableOpacity
        style={styles.navItem}
        onPress={() => setPage(8)}
      >
        <FontAwesome5
          name="user"
          size={21}
          color={
            page === 8
              ? "#FB5203"
              : "#777777"
          }
        />

        <Text
          style={
            page === 8
              ? styles.activeNavText
              : styles.navText
          }
        >
          Profile
        </Text>
      </TouchableOpacity>
    </View>
  );
}

// =========================================================
// RATING BAR
// =========================================================

function RatingBar({
  number,
  percentage,
  width,
}: {
  number: string;
  percentage: string;
  width: string;
}) {
  return (
    <View style={styles.ratingBarRow}>
      <Text
        style={styles.ratingBarNumber}
      >
        {number}
      </Text>

      <View
        style={styles.ratingBarBackground}
      >
        <View
          style={[
            styles.ratingBarFill,
            {
              width: width as any,
            },
          ]}
        />
      </View>

      <Text
        style={styles.ratingPercentage}
      >
        {percentage}
      </Text>
    </View>
  );
}

// =========================================================
// STYLES
// =========================================================

const styles = StyleSheet.create({
  // =========================================================
  // SPLASH
  // =========================================================

  homeContainer: {
    flex: 1,
    backgroundColor: "#FB5203",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 25,
  },

  homeImage: {
    width: 90,
    height: 90,
    marginBottom: 18,
  },

  homeTitle: {
    fontSize: 38,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 15,
  },

  homeMessage: {
    fontSize: 25,
    fontWeight: "600",
    color: "#FFFFFF",
    textAlign: "center",
    lineHeight: 35,
    marginBottom: 40,
  },

  homeButton: {
    width: "85%",
    backgroundColor: "#FFFFFF",
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: "center",
  },

  homeButtonText: {
    color: "#FB5203",
    fontSize: 18,
    fontWeight: "bold",
  },

  // =========================================================
  // ONBOARDING
  // =========================================================

  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 25,
  },

  backButton: {
    position: "absolute",
    top: 55,
    left: 20,
    width: 45,
    height: 45,
    borderRadius: 23,
    backgroundColor: "#000000",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
  },

  backArrow: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "bold",
  },

  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 50,
  },

  pageImage: {
    width: 260,
    height: 260,
    marginBottom: 35,
  },

  title: {
    fontSize: 29,
    fontWeight: "bold",
    color: "#FB5203",
    textAlign: "center",
    marginBottom: 15,
  },

  message: {
    fontSize: 17,
    color: "#555555",
    textAlign: "center",
    lineHeight: 26,
  },

  bottom: {
    paddingBottom: 40,
    alignItems: "center",
  },

  dots: {
    flexDirection: "row",
    marginBottom: 25,
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#DDDDDD",
    marginHorizontal: 5,
  },

  activeDot: {
    width: 24,
    backgroundColor: "#FB5203",
  },

  nextButton: {
    width: "90%",
    backgroundColor: "#FB5203",
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: "center",
  },

  nextText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
  },

  // =========================================================
  // LOGIN
  // =========================================================

  loginContainer: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  loginScrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 25,
    paddingTop: 75,
    paddingBottom: 35,
  },

  loginBackButton: {
    position: "absolute",
    top: 55,
    left: 20,
    width: 45,
    height: 45,
    borderRadius: 23,
    backgroundColor: "#000000",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
  },

  loginBackArrow: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "bold",
  },

  loginImage: {
    width: 80,
    height: 80,
    alignSelf: "center",
    marginBottom: 12,
  },

  welcomeTitle: {
    fontSize: 27,
    fontWeight: "bold",
    color: "#222222",
    textAlign: "center",
    marginBottom: 8,
  },

  welcomeMessage: {
    fontSize: 16,
    color: "#777777",
    textAlign: "center",
    marginBottom: 22,
  },

  tabsContainer: {
    flexDirection: "row",
    width: "100%",
    height: 52,
    backgroundColor: "#F1F1F1",
    borderRadius: 28,
    padding: 4,
    marginBottom: 25,
  },

  tab: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F1F1F1",
    borderRadius: 25,
  },

  activeTab: {
    backgroundColor: "#FFFFFF",
  },

  tabText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#777777",
  },

  activeTabText: {
    color: "#222222",
    fontWeight: "bold",
  },

  formContainer: {
    width: "100%",
  },

  inputLabel: {
    fontSize: 15,
    fontWeight: "600",
    color: "#333333",
    marginBottom: 8,
  },

  input: {
    height: 52,
    borderRadius: 12,
    paddingHorizontal: 15,
    fontSize: 15,
    color: "#222222",
    marginBottom: 20,
    backgroundColor: "#F1F1F1",
  },

  passwordContainer: {
    position: "relative",
    width: "100%",
  },

  passwordInput: {
    height: 52,
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingRight: 50,
    fontSize: 15,
    color: "#222222",
    marginBottom: 20,
    backgroundColor: "#F1F1F1",
  },

  eyeButton: {
    position: "absolute",
    right: 15,
    top: 15,
  },

  forgotButton: {
    alignItems: "flex-end",
    marginTop: -8,
    marginBottom: 20,
  },

  forgotText: {
    color: "#FB5203",
    fontSize: 14,
    fontWeight: "600",
  },

  orangeButton: {
    width: "100%",
    height: 52,
    backgroundColor: "#FB5203",
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
  },

  orangeButtonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "bold",
  },

  orContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 20,
  },

  line: {
    flex: 1,
    height: 1,
    backgroundColor: "#DDDDDD",
  },

  orText: {
    marginHorizontal: 12,
    fontSize: 13,
    color: "#777777",
  },

  socialButton: {
    width: "100%",
    height: 52,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
    backgroundColor: "#F1F1F1",
  },

  socialImage: {
    width: 22,
    height: 22,
    marginRight: 12,
  },

  socialText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#333333",
  },

  // =========================================================
  // FOOD HOME
  // =========================================================

  foodHome: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  foodHomeContent: {
    paddingBottom: 100,
  },

  deliverySection: {
    backgroundColor: "#FFFFFF",
    paddingTop: 55,
    paddingHorizontal: 22,
    paddingBottom: 20,
  },

  deliverText: {
    fontSize: 13,
    color: "#777777",
    marginBottom: 5,
  },

  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },

  locationIconCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#FB5203",
    justifyContent: "center",
    alignItems: "center",
  },

  addressText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#222222",
    marginLeft: 8,
  },

  searchContainer: {
    height: 52,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: "#DDDDDD",
  },

  searchInput: {
    flex: 1,
    fontSize: 14,
    color: "#000000",
    marginLeft: 10,
  },

  // =========================================================
  // OFFER
  // =========================================================

  offerBox: {
    marginHorizontal: 22,
    marginTop: 5,
    marginBottom: 25,
    backgroundColor: "#FB5203",
    borderRadius: 20,
    padding: 22,
  },

  offerSmall: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 5,
  },

  offerTitle: {
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 5,
  },

  offerMessage: {
    color: "#FFFFFF",
    fontSize: 15,
    marginBottom: 18,
  },

  orderNowButton: {
    backgroundColor: "#FFFFFF",
    alignSelf: "flex-start",
    paddingHorizontal: 22,
    paddingVertical: 11,
    borderRadius: 25,
  },

  orderNowText: {
    color: "#FB5203",
    fontSize: 15,
    fontWeight: "bold",
  },

  // =========================================================
  // CATEGORIES
  // =========================================================

  sectionContainer: {
    paddingHorizontal: 22,
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#222222",
    marginBottom: 15,
  },

  categoryScroll: {
    paddingBottom: 5,
  },

  categoryItem: {
    width: 75,
    alignItems: "center",
    marginRight: 15,
  },

  categoryImage: {
    width: 68,
    height: 68,
    borderRadius: 34,
  },

  selectedCategoryImage: {
    borderWidth: 3,
    borderColor: "#FB5203",
  },

  scrollLineContainer: {
    paddingHorizontal: 22,
    marginTop: 20,
    marginBottom: 20,
  },

  scrollLine: {
    height: 1,
    backgroundColor: "#DDDDDD",
    width: "100%",
  },

  popularTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#222222",
    marginBottom: 15,
  },

  foodCard: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#EEEEEE",
    padding: 10,
    marginBottom: 15,
  },

  foodImage: {
    width: 105,
    height: 105,
    borderRadius: 12,
  },

  foodInfo: {
    flex: 1,
    paddingLeft: 13,
    justifyContent: "center",
  },

  foodName: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#222222",
    marginBottom: 5,
  },

  foodDescription: {
    fontSize: 13,
    color: "#777777",
    lineHeight: 19,
  },

  foodPrice: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#FB5203",
    marginTop: 7,
  },

  // =========================================================
  // DETAILS
  // =========================================================

  detailsPage: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  detailsContent: {
    paddingBottom: 35,
  },

  detailsImageContainer: {
    width: "100%",
    height: 300,
    position: "relative",
    backgroundColor: "#FFFFFF",
  },

  detailsImage: {
    width: "100%",
    height: "100%",
  },

  detailsBackButton: {
    position: "absolute",
    top: 55,
    left: 20,
    width: 45,
    height: 45,
    borderRadius: 23,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
  },

  detailsBackArrow: {
    color: "#000000",
    fontSize: 28,
    fontWeight: "bold",
  },

  favoriteButton: {
    position: "absolute",
    top: 55,
    right: 20,
    width: 45,
    height: 45,
    borderRadius: 23,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
  },

  detailsWhiteBox: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 22,
    paddingTop: 22,
  },

  detailsFoodName: {
    fontSize: 27,
    fontWeight: "bold",
    color: "#222222",
    marginBottom: 12,
  },

  detailsDescription: {
    fontSize: 15,
    color: "#555555",
    lineHeight: 23,
    marginBottom: 18,
  },

  // =========================================================
  // RATING
  // =========================================================

  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
  },

  ratingNumber: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#000000",
    marginRight: 8,
  },

  starsRow: {
    flexDirection: "row",
    gap: 3,
  },

  reviewText: {
    fontSize: 14,
    color: "#000000",
    marginLeft: 10,
  },

  ratingBreakdown: {
    width: "100%",
    marginBottom: 22,
  },

  ratingBarRow: {
    flexDirection: "row",
    alignItems: "center",
    height: 23,
  },

  ratingBarNumber: {
    width: 18,
    fontSize: 13,
    color: "#222222",
  },

  ratingBarBackground: {
    flex: 1,
    height: 7,
    backgroundColor: "#EEEEEE",
    borderRadius: 5,
    overflow: "hidden",
    marginHorizontal: 8,
  },

  ratingBarFill: {
    height: 7,
    backgroundColor: "#FB5203",
    borderRadius: 5,
  },

  ratingPercentage: {
    width: 35,
    textAlign: "right",
    fontSize: 12,
    color: "#555555",
  },

  priceLabel: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#000000",
    marginBottom: 5,
  },

  detailsPrice: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#000000",
    marginBottom: 20,
  },

  quantityLabel: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#000000",
    marginBottom: 10,
  },

  quantityRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 25,
  },

  quantityButton: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: "#FFE1D3",
    justifyContent: "center",
    alignItems: "center",
  },

  quantityButtonText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FB5203",
  },

  quantityNumberBox: {
    width: 55,
    height: 42,
    justifyContent: "center",
    alignItems: "center",
  },

  quantityNumber: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000000",
  },

  detailsActionButton: {
    width: "100%",
    height: 54,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: "#FB5203",
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },

  selectedActionButton: {
    backgroundColor: "#FB5203",
  },

  detailsActionText: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#FB5203",
  },

  selectedActionText: {
    color: "#FFFFFF",
  },

  // =========================================================
  // CART
  // =========================================================

  cartPage: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  cartHeader: {
    height: 105,
    paddingTop: 55,
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  cartBackButton: {
    width: 45,
    height: 45,
    borderRadius: 23,
    justifyContent: "center",
    alignItems: "center",
  },

  cartBackArrow: {
    color: "#000000",
    fontSize: 30,
    fontWeight: "bold",
  },

  cartTitle: {
    flex: 1,
    textAlign: "center",
    fontSize: 28,
    fontWeight: "bold",
    color: "#222222",
  },

  cartHeaderSpace: {
    width: 45,
  },

  cartList: {
    paddingHorizontal: 22,
    paddingTop: 10,
    paddingBottom: 120,
  },

  cartItemCard: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#EEEEEE",
    borderRadius: 16,
    padding: 12,
    marginBottom: 15,
  },

  cartItemImage: {
    width: 105,
    height: 105,
    borderRadius: 12,
  },

  cartItemInfo: {
    flex: 1,
    paddingLeft: 14,
    justifyContent: "center",
  },

  cartItemName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#222222",
    marginBottom: 7,
  },

  cartItemPrice: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#000000",
    marginBottom: 10,
  },

  cartQuantityRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  cartQuantityButton: {
    width: 36,
    height: 36,
    borderRadius: 9,
    backgroundColor: "#FFE1D3",
    justifyContent: "center",
    alignItems: "center",
  },

  cartQuantityButtonText: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#FB5203",
  },

  cartQuantityNumberBox: {
    width: 45,
    height: 36,
    justifyContent: "center",
    alignItems: "center",
  },

  cartQuantityNumber: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#000000",
  },

  emptyCartPage: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingBottom: 80,
  },

  emptyCartImage: {
    width: 150,
    height: 150,
    marginBottom: 20,
  },

  emptyCartTitle: {
    fontSize: 23,
    fontWeight: "bold",
    color: "#222222",
    marginBottom: 8,
  },

  emptyCartMessage: {
    fontSize: 15,
    color: "#777777",
  },

  checkoutButton: {
    position: "absolute",
    left: 22,
    right: 22,
    bottom: 82,
    height: 55,
    borderRadius: 28,
    backgroundColor: "#FB5203",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
  },

  checkoutButtonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "bold",
  },

  // =========================================================
  // CHECKOUT
  // =========================================================

  checkoutPage: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  checkoutHeader: {
    height: 105,
    paddingTop: 55,
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  checkoutBackButton: {
    width: 45,
    height: 45,
    justifyContent: "center",
    alignItems: "center",
  },

  checkoutBackArrow: {
    color: "#000000",
    fontSize: 30,
    fontWeight: "bold",
  },

  checkoutTitle: {
    flex: 1,
    textAlign: "center",
    fontSize: 28,
    fontWeight: "bold",
    color: "#222222",
  },

  checkoutHeaderSpace: {
    width: 45,
  },

  checkoutContent: {
    paddingHorizontal: 22,
    paddingBottom: 120,
  },

  deliveryInfoSection: {
    width: "100%",
    minHeight: 125,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 25,
  },

  deliveryTextSection: {
    flex: 1,
  },

  checkoutSectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#222222",
    marginBottom: 12,
  },

  checkoutAddress: {
    fontSize: 15,
    color: "#222222",
    marginBottom: 5,
  },

  checkoutCity: {
    fontSize: 15,
    color: "#555555",
  },

  addressImage: {
    width: 90,
    height: 90,
    marginLeft: 15,
  },

  orderSummarySection: {
    backgroundColor: "#FFFFFF",
    marginBottom: 30,
  },

  checkoutItemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#EEEEEE",
  },

  checkoutItemName: {
    flex: 1,
    fontSize: 15,
    color: "#333333",
  },

  checkoutItemPrice: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#000000",
    marginLeft: 10,
  },

  deliveryTimeSection: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    paddingVertical: 15,
    marginBottom: 25,
  },

  timeImage: {
    width: 55,
    height: 55,
    marginRight: 15,
  },

  timeTextSection: {
    flex: 1,
  },

  deliveryTime: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#222222",
    marginBottom: 5,
  },

  deliveryTimeMessage: {
    fontSize: 14,
    color: "#777777",
  },

  // =========================================================
  // PAYMENT
  // =========================================================

  paymentSection: {
    backgroundColor: "#FFFFFF",
    marginBottom: 25,
  },

  paymentSectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#222222",
    marginBottom: 15,
  },

  paymentMethodCard: {
    width: "100%",
    minHeight: 78,
    borderWidth: 1,
    borderColor: "#EEEEEE",
    borderRadius: 15,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    marginBottom: 12,
  },

  selectedPaymentMethod: {
    borderColor: "#FB5203",
    backgroundColor: "#FFF8F4",
  },

  paymentTextContainer: {
    flex: 1,
  },

  paymentMethodTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#222222",
    marginBottom: 4,
  },

  paymentMethodSubtitle: {
    fontSize: 13,
    color: "#777777",
  },

  paymentImage: {
    width: 50,
    height: 50,
    marginLeft: 10,
  },

  selectedCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#FB5203",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 10,
  },

  selectedCheck: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "bold",
  },

  payNowButton: {
    position: "absolute",
    left: 22,
    right: 22,
    bottom: 25,
    height: 55,
    borderRadius: 28,
    backgroundColor: "#FB5203",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 20,
  },

  payNowButtonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "bold",
  },

  // =========================================================
  // PAYMENT SUCCESSFUL
  // =========================================================

  paymentSuccessPage: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  paymentSuccessContent: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 25,
    paddingTop: 60,
    paddingBottom: 50,
  },

  paymentSuccessImage: {
    width: 150,
    height: 150,
    marginBottom: 25,
  },

  paymentSuccessTitle: {
    fontSize: 29,
    fontWeight: "bold",
    color: "#222222",
    textAlign: "center",
    marginBottom: 15,
  },

  paymentSuccessMessage: {
    fontSize: 15,
    color: "#777777",
    textAlign: "center",
    lineHeight: 24,
    marginBottom: 30,
  },

  orderIdBox: {
    width: "100%",
    backgroundColor: "#F7F7F7",
    borderRadius: 15,
    paddingVertical: 18,
    paddingHorizontal: 20,
    alignItems: "center",
    marginBottom: 30,
  },

  orderIdLabel: {
    fontSize: 14,
    color: "#777777",
    marginBottom: 7,
  },

  orderIdNumber: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#222222",
    letterSpacing: 1,
  },

  successActionButton: {
    width: "100%",
    height: 55,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: "#FB5203",
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 14,
  },

  successActionButtonSelected: {
    backgroundColor: "#FB5203",
  },

  successActionText: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#FB5203",
  },

  successActionTextSelected: {
    color: "#FFFFFF",
  },

  // =========================================================
  // BOTTOM NAVIGATION
  // =========================================================

  bottomNav: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 75,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#EEEEEE",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },

  navItem: {
    alignItems: "center",
    justifyContent: "center",
    width: "25%",
  },

  navText: {
    marginTop: 5,
    fontSize: 11,
    color: "#777777",
  },

  activeNavText: {
    marginTop: 5,
    fontSize: 11,
    color: "#FB5203",
    fontWeight: "600",
  },

  cartNavIcon: {
    position: "relative",
    width: 25,
    height: 25,
    alignItems: "center",
    justifyContent: "center",
  },

  cartBadge: {
    position: "absolute",
    top: -6,
    right: -9,
    minWidth: 17,
    height: 17,
    borderRadius: 9,
    backgroundColor: "#FB5203",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 3,
  },

  cartBadgeText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "bold",
  },

  // =========================================================
  // ORDERS
  // =========================================================

  orderPage: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  orderHeader: {
    paddingTop: 60,
    paddingHorizontal: 22,
    paddingBottom: 20,
  },

  orderTitle: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#222222",
  },

  orderSubtitle: {
    fontSize: 15,
    color: "#777777",
    marginTop: 5,
  },

  orderTabs: {
    flexDirection: "row",
    marginHorizontal: 22,
    backgroundColor: "#F3F3F3",
    borderRadius: 30,
    padding: 4,
    marginBottom: 20,
  },

  orderTabButton: {
    flex: 1,
    height: 45,
    borderRadius: 23,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F3F3F3",
  },

  orderTabSelected: {
    backgroundColor: "#FFFFFF",
  },

  orderTabText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#777777",
  },

  orderTabSelectedText: {
    color: "#222222",
  },

  ordersList: {
    paddingHorizontal: 22,
    paddingBottom: 100,
  },

  orderCard: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#EEEEEE",
    borderRadius: 16,
    padding: 12,
    marginBottom: 16,
  },

  orderImage: {
    width: 100,
    height: 100,
    borderRadius: 12,
  },

  orderInfo: {
    flex: 1,
    paddingLeft: 13,
  },

  restaurantName: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#222222",
  },

  orderPrice: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#FB5203",
    marginTop: 3,
  },

  orderFood: {
    fontSize: 12,
    color: "#666666",
    marginTop: 4,
  },

  orderTime: {
    fontSize: 13,
    color: "#000000",
    marginTop: 5,
  },

  statusTrackRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 9,
  },

  statusClock: {
    marginLeft: 10,
  },

  onWayText: {
    color: "#FB5203",
    fontSize: 12,
    fontWeight: "bold",
    marginLeft: 5,
  },

  minutesText: {
    color: "#000000",
    fontSize: 12,
    marginLeft: 4,
  },

  trackText: {
    color: "#FB5203",
    fontSize: 13,
    fontWeight: "bold",
    marginLeft: 10,
  },

  deliveredRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 9,
  },

  doubleTickBox: {
    width: 27,
    height: 23,
    borderWidth: 1,
    borderColor: "#DDDDDD",
    borderRadius: 4,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },

  doubleTick: {
    color: "#20A64A",
    fontSize: 13,
    fontWeight: "bold",
  },

  deliveredText: {
    color: "#20A64A",
    fontSize: 13,
    fontWeight: "bold",
    marginLeft: 6,
  },

  reorderText: {
    color: "#FB5203",
    fontSize: 14,
    fontWeight: "bold",
    marginLeft: 15,
  },

  // =========================================================
  // CHAT
  // =========================================================

  chatPage: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  chatHeader: {
    paddingTop: 60,
    paddingHorizontal: 22,
  },

  chatTitle: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#222222",
  },

  emptyCartContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingBottom: 70,
  },

  bagCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#EEEEEE",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },

  // =========================================================
  // PROFILE
  // =========================================================

  profilePage: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  profileMainBox: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  profileOrangeSection: {
    height: "50%",
    backgroundColor: "#FB5203",
    paddingTop: 65,
    paddingHorizontal: 25,
    alignItems: "center",
  },

  profileTitle: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 8,
  },

  profileMessage: {
    fontSize: 16,
    color: "#FFFFFF",
  },

  profileWhiteSection: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    paddingTop: 0,
  },

  profileImageCircle: {
    width: 115,
    height: 115,
    borderRadius: 58,
    backgroundColor: "#FFFFFF",
    borderWidth: 4,
    borderColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    marginTop: -58,
    overflow: "hidden",
    elevation: 4,
  },

  profileImage: {
    width: "100%",
    height: "100%",
  },

  profileName: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#222222",
    marginTop: 18,
  },

  profileEmail: {
    fontSize: 15,
    color: "#777777",
    marginTop: 6,
  },

  // =========================================================
  // PROFILE STATISTICS
  // =========================================================

  profileStatsRow: {
    width: "92%",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    marginTop: 25,
    marginBottom: 5,
  },

  profileStatItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  profileStatNumber: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#222222",
    marginBottom: 5,
  },

  profileStatLabel: {
    fontSize: 13,
    color: "#777777",
  },

  premiumBadge: {
    backgroundColor: "#FFE1D3",
    paddingHorizontal: 18,
    paddingVertical: 9,
    borderRadius: 20,
    marginTop: 15,
  },

  premiumText: {
    color: "#FB5203",
    fontSize: 14,
    fontWeight: "bold",
  },

  // =========================================================
  // PROFILE ORDERS / ADDRESSES / PAYMENTS
  // =========================================================

  profileMenuContainer: {
    width: "92%",
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F1F1F1",
    borderRadius: 18,
    padding: 5,
    marginTop: 22,
  },

  profileMenuItem: {
    flex: 1,
    height: 48,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    backgroundColor: "#F1F1F1",
  },

  profileMenuItemSelected: {
    backgroundColor: "#FFFFFF",
    elevation: 2,
    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },

  profileMenuText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#777777",
    marginLeft: 6,
  },

  profileMenuTextSelected: {
    color: "#222222",
    fontWeight: "bold",
  },
});
