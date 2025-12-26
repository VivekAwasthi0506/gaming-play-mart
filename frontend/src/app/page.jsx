"use client";
import { motion } from "motion/react";
import {
    ShoppingCart,
    Gamepad2,
    Headphones,
    Mouse,
    Keyboard,
    Star,
} from "lucide-react";
// import Image from "next/image";

// Card Component
const Card = ({ children, className = "" }) => (
    <div className={`rounded-lg border ${className}`}>
        {children}
    </div>
);

// CardContent Component
const CardContent = ({ children, className = "" }) => (
    <div className={className}>
        {children}
    </div>
);

// Button Component
const Button = ({ children, size = "md", variant = "primary", className = "", ...props }) => {
    const baseStyles = "font-semibold transition-all duration-200 cursor-pointer";
    const sizeStyles = {
        sm: "px-3 py-1 text-sm",
        md: "px-6 py-2 text-base",
        lg: "px-8 py-3 text-lg",
    };
    const variantStyles = {
        primary: "bg-red-500 text-white hover:bg-red-600",
        outline: "border border-zinc-300 text-white hover:bg-zinc-800",
    };

    return (
        <button className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`} {...props}>
            {children}
        </button>
    );
};

const categories = [
    { icon: Headphones, title: "Headsets" },
    { icon: Mouse, title: "Gaming Mouse" },
    { icon: Keyboard, title: "Keyboards" },
    { icon: Gamepad2, title: "Controllers" },
];

const products = [
    { id: 1, name: "Pro Gaming Mouse", price: 2999 },
    { id: 2, name: "RGB Mechanical Keyboard", price: 5999 },
    { id: 3, name: "Surround Headset", price: 4499 },
];

export default function Home() {
    return (
        <main className="min-h-screen bg-gradient-to-b from-black via-zinc-900 to-black text-white">

            {/* Navbar */}
            <nav className="flex justify-between items-center px-6 py-4 border-b border-zinc-800 sticky top-0 bg-black/80 backdrop-blur z-50">
                <h1 className="text-xl font-bold text-red-500">GGear</h1>
                <div className="flex gap-6 text-sm text-zinc-300">
                    <a href="#categories" className="hover:text-white">Categories</a>
                    <a href="#featured" className="hover:text-white">Featured</a>
                    <a href="#contact" className="hover:text-white">Contact</a>
                </div>
                <Button size="sm" className="rounded-xl">Login</Button>
            </nav>

            {/* Hero Section */}
            <section className="container mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">
                <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}>
                    <h1 className="text-4xl md:text-6xl font-bold">
                        Level Up Your <span className="text-red-500">Gaming</span> Setup
                    </h1>
                    <p className="mt-6 text-zinc-300">
                        Premium gaming gear engineered for performance.
                    </p>
                    <div className="mt-8 flex gap-4">
                        <Button className="rounded-2xl px-6 py-5">Shop Now</Button>
                        <Button variant="outline" className="rounded-2xl px-6 py-5">
                            Explore Gear
                        </Button>
                    </div>
                </motion.div>

                <img
                    src="https://dummyimage.com/600x400/111/fff&text=Gaming+Gear"
                    alt="Gaming Gear"
                    width={600}
                    height={400}
                    className="rounded-3xl shadow-2xl"
                />
            </section>

            {/* Categories */}
            <section id="categories" className="container mx-auto px-6 py-16">
                <h2 className="text-3xl font-semibold mb-10">Top Categories</h2>
                <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
                    {categories.map((item, i) => (
                        <motion.div key={i} whileHover={{ scale: 1.05 }}>
                            <Card className="bg-zinc-900 border-zinc-800 rounded-2xl">
                                <CardContent className="p-6 text-center">
                                    <item.icon className="h-10 w-10 mx-auto" />
                                    <h3 className="mt-4">{item.title}</h3>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Featured Products */}
            <section id="featured" className="container mx-auto px-6 py-16">
                <h2 className="text-3xl font-semibold mb-10">Featured Gear</h2>
                <div className="grid md:grid-cols-3 gap-8">
                    {products.map((item) => (
                        <Card key={item.id} className="bg-zinc-900 border-zinc-800 rounded-2xl">
                            <CardContent className="p-6">
                                <img
                                    src={`https://dummyimage.com/400x250/222/fff&text=Gear+${item.id}`}
                                    alt={item.name}
                                    width={400}
                                    height={250}
                                    className="rounded-xl mb-4"
                                />
                                <h3 className="text-xl font-semibold">{item.name}</h3>

                                <div className="flex text-yellow-400 my-2">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="h-4 w-4" />
                                    ))}
                                </div>

                                <div className="flex justify-between items-center mt-4">
                                    <span className="font-bold">₹{item.price}</span>
                                    <Button size="sm" className="rounded-xl flex gap-2">
                                        <ShoppingCart className="h-4 w-4" /> Add
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </section>

            {/* Contact */}
            <section id="contact" className="container mx-auto px-6 py-16 text-center">
                <h2 className="text-3xl font-semibold mb-4">Contact Us</h2>
                <Button className="rounded-2xl px-8">support@ggear.com</Button>
            </section>

        </main>
    );
}