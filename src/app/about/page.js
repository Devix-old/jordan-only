'use client';

import Header from '../../components/Header';
import CartDrawer from '../../components/CartDrawer';
import Image from 'next/image';

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <CartDrawer />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              About <span className="gradient-text">JordanOnly</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
              Where passion meets authenticity in the world of Jordan
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="animate-fadeInLeft">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <div className="space-y-6 text-lg text-gray-600">
                <p>
                  JordanOnly was born from a simple belief: every Jordan fan deserves access to authentic, 
                  high-quality products that embody the spirit of greatness. Founded in 2020 by a team of 
                  passionate sneakerheads and fashion enthusiasts, we&apos;ve dedicated ourselves to curating 
                  the finest collection of Jordan products.
                </p>
                <p>
                  What started as a small online store has grown into a premier destination for Jordan 
                  aficionados worldwide. We understand that wearing Jordan isn&apos;t just about style—it&apos;s 
                  about embodying the excellence, determination, and legacy that Michael Jordan represents.
                </p>
                <p>
                  Today, we&apos;re proud to serve thousands of customers who share our passion for quality, 
                  authenticity, and the Jordan brand&apos;s timeless appeal.
                </p>
              </div>
            </div>
            <div className="animate-fadeInRight">
              <div className="relative">
                <div className="relative w-full h-96 rounded-2xl overflow-hidden shadow-2xl">
                  <Image
                    src="https://images.unsplash.com/photo-1556906781-9a412961c28c?w=600&h=600&fit=crop"
                    alt="Jordan Story"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "🎯",
                title: "Authenticity",
                description: "Every product is verified authentic. We partner directly with authorized retailers and brands to ensure you receive genuine Jordan products."
              },
              {
                icon: "⭐",
                title: "Quality",
                description: "We believe in offering only the highest quality products. From premium materials to exceptional craftsmanship, quality is never compromised."
              },
              {
                icon: "🚀",
                title: "Innovation",
                description: "We stay ahead of trends and continuously innovate our platform to provide the best shopping experience for our customers."
              }
            ].map((value, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg text-center animate-fadeInUp" style={{animationDelay: `${index * 0.2}s`}}>
                <div className="text-6xl mb-6">{value.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The passionate individuals behind JordanOnly
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Alex Johnson",
                role: "Founder & CEO",
                image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
                description: "Sneaker enthusiast with 15+ years in the industry. Started collecting Jordans at age 12."
              },
              {
                name: "Sarah Chen",
                role: "Creative Director",
                image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop",
                description: "Former Nike designer who brings authentic Jordan expertise to our product curation."
              },
              {
                name: "Marcus Williams",
                role: "Operations Manager",
                image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
                description: "Logistics expert ensuring fast, reliable delivery of your favorite Jordan products."
              }
            ].map((member, index) => (
              <div key={index} className="text-center animate-fadeInUp" style={{animationDelay: `${index * 0.2}s`}}>
                <div className="relative mb-6 w-48 h-48 mx-auto">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="rounded-full object-cover shadow-lg"
                  />
                  <div className="absolute inset-0 rounded-full bg-gradient-to-t from-red-600/20 to-transparent"></div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-red-600 font-semibold mb-4">{member.role}</p>
                <p className="text-gray-600">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-gradient-to-r from-red-600 to-red-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            Our Mission
          </h2>
          <p className="text-xl md:text-2xl leading-relaxed">
            To be the ultimate destination for Jordan enthusiasts, providing authentic products, 
            exceptional service, and a community that celebrates the legacy of greatness. We&apos;re 
            not just selling products—we&apos;re building a movement.
          </p>
        </div>
      </section>
    </div>
  );
}

