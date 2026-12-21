
const coupons = [
    {
        code: "WELCOME10",
        title: "Welcome Offer",
        description: "Get 10% off your order.",
        type: "percent",
        value: 10,
        maxDiscount: 200,
        minOrder: 499,
        expiry: "2027-12-31",
    },
    {
        code: "SAVE100",
        title: "Flat ₹100 Off",
        description: "Save ₹100 on your purchase.",
        type: "flat",
        value: 100,
        minOrder: 799,
        expiry: "2027-12-31",
    },
    {
        code: "DAYFORM20",
        title: "Big Savings",
        description: "Get 20% off up to ₹300.",
        type: "percent",
        value: 20,
        maxDiscount: 300,
        minOrder: 1499,
        expiry: "2027-12-31",
    },
    {
        code: "FREESHIP",
        title: "Free Shipping",
        description: "Get ₹49 off your order.",
        type: "flat",
        value: 49,
        minOrder: 399,
        expiry: "2027-12-31",
    },
    {
        code: "MEGA250",
        title: "Mega Deal",
        description: "Flat ₹250 off on larger orders.",
        type: "flat",
        value: 250,
        minOrder: 1999,
        expiry: "2027-12-31",
    },
];

export default coupons;
