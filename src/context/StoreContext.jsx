import { useEffect, useMemo, useState } from "react";
import { StoreContext } from "./storeContext";
import { calculateCouponDiscount, getCouponStatus } from "../utils/coupon";

export function StoreProvider({ children }) {
    const [cart, setCart] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("dayform-cart")) || [];
        } catch {
            return [];
        }
    });

    const [coupon, setCoupon] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("dayform-coupon")) || null;
        } catch {
            return null;
        }
    });

    useEffect(() => {
        localStorage.setItem("dayform-cart", JSON.stringify(cart));
    }, [cart]);

    useEffect(() => {
        if (coupon) {
            localStorage.setItem("dayform-coupon", JSON.stringify(coupon));
        } else {
            localStorage.removeItem("dayform-coupon");
        }
    }, [coupon]);

    const addToCart = (product, size) => {
        setCart((current) => {
            const existing = current.find(
                (item) => item.id === product.id && item.size === size
            );

            if (existing) {
                return current.map((item) =>
                    item.id === product.id && item.size === size
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }

            return [...current, { ...product, size, quantity: 1 }];
        });
    };

    const updateQuantity = (id, size, quantity) => {
        if (quantity < 1) return;
        setCart((current) =>
            current.map((item) =>
                item.id === id && item.size === size ? { ...item, quantity } : item
            )
        );
    };

    const updateItemSize = (id, oldSize, newSize) => {
        if (oldSize === newSize) return;
        setCart((current) => {
            const moving = current.find(
                (item) => item.id === id && item.size === oldSize
            );
            if (!moving) return current;

            const targetExists = current.find(
                (item) => item.id === id && item.size === newSize
            );

            if (targetExists) {
                return current
                    .filter((item) => !(item.id === id && item.size === oldSize))
                    .map((item) =>
                        item.id === id && item.size === newSize
                            ? { ...item, quantity: item.quantity + moving.quantity }
                            : item
                    );
            }

            return current.map((item) =>
                item.id === id && item.size === oldSize
                    ? { ...item, size: newSize }
                    : item
            );
        });
    };

    const removeFromCart = (id, size) => {
        setCart((current) =>
            current.filter((item) => !(item.id === id && item.size === size))
        );
    };

    const clearCart = () => {
        setCart([]);
        setCoupon(null);
    };

    const subtotal = useMemo(
        () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
        [cart]
    );

    const mrpTotal = useMemo(
        () => cart.reduce((sum, item) => sum + item.mrp * item.quantity, 0),
        [cart]
    );

    const productDiscount = mrpTotal - subtotal;
    const activeCoupon =
        coupon && getCouponStatus(coupon, subtotal).eligible ? coupon : null;
    const couponDiscount = calculateCouponDiscount(coupon, subtotal);

    const deliveryFee = subtotal === 0 || subtotal >= 999 ? 0 : 49;
    const total = Math.max(0, subtotal - couponDiscount + deliveryFee);
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <StoreContext.Provider
            value={{
                cart,
                coupon: activeCoupon,
                rawCoupon: coupon,
                setCoupon,
                addToCart,
                updateQuantity,
                updateItemSize,
                removeFromCart,
                clearCart,
                subtotal,
                mrpTotal,
                productDiscount,
                couponDiscount,
                deliveryFee,
                total,
                itemCount,
            }}
        >
            {children}
        </StoreContext.Provider>
    );
}
