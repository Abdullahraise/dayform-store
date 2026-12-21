
import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Menu, X, ShoppingBag } from "lucide-react";
import { useStore } from "../context/useStore";

export default function Navbar() {
    const { itemCount } = useStore();
    const [searchParams] = useSearchParams();
    const [menuOpen, setMenuOpen] = useState(false);

    const categories = ["Boys", "Teens", "Men", "Essentials"];

    return (
        <header className="navbar">
            <div className="nav-inner">
                <Link to="/" className="brand" onClick={() => setMenuOpen(false)}>
                    DAYFORM<span>.</span>
                </Link>

                <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
                    {categories.map((category) => (
                        <Link
                            key={category}
                            to={`/?category=${category}`}
                            className={
                                searchParams.get("category") === category ? "active" : ""
                            }
                            onClick={() => setMenuOpen(false)}
                        >
                            {category}
                        </Link>
                    ))}
                </nav>

                <div className="nav-actions">
                    <Link
                        to="/cart"
                        className="bag-link"
                        onClick={() => setMenuOpen(false)}
                    >
                        <ShoppingBag size={19} />
                        <span>Bag</span>
                        <span className="bag-count">{itemCount}</span>
                    </Link>

                    <button
                        className="menu-toggle"
                        type="button"
                        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                        aria-expanded={menuOpen}
                        onClick={() => setMenuOpen((open) => !open)}
                    >
                        {menuOpen ? <X size={23} /> : <Menu size={23} />}
                    </button>
                </div>
            </div>
        </header>
    );
}
