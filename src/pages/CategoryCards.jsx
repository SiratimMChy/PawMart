import { Link } from 'react-router';
import { PawPrint, Bone, Gift, Pill, ArrowRight } from 'lucide-react';

const categories = [
  {
    title: 'Pets (Adoption)',
    subtitle: 'Loving companions waiting for home',
    value: 'Pets',
    path: '/Pets/all',
    icon: PawPrint,
    bgImage: 'https://i.ibb.co/Fbhz9gnV/pets.jpg',
  },
  {
    title: 'Pet Food',
    subtitle: 'Nutritious daily meals & treats',
    value: 'Food',
    path: '/Food/all',
    icon: Bone,
    bgImage: 'https://i.ibb.co/cfrKvQL/food.jpg',
  },
  {
    title: 'Accessories',
    subtitle: 'Collars, beds, bowls & toys',
    value: 'Accessories',
    path: '/Accessories/all',
    icon: Gift,
    bgImage: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=500',
  },
  {
    title: 'Pet Care Products',
    subtitle: 'Grooming & health essentials',
    value: 'CareProducts',
    path: '/CareProducts/all',
    icon: Pill,
    bgImage: 'https://i.ibb.co/4ZxNKc2N/pet-care.jpg',
  },
];

const CategoryCards = () => {
  return (
    <section className="page-container pt-20 sm:pt-24 pb-12">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
        <div>
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary mb-2">
            <span className="w-5 h-px bg-linear-to-r from-blue-600 to-cyan-600" />
            Browse PawMart
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-base-content tracking-tight">
            All{' '}
            <span className="bg-linear-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Categories
            </span>
          </h2>
        </div>

        <Link
          to="/PetsAndSupplies"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-base-content/75 hover:text-primary transition-colors duration-200 group self-start sm:self-auto"
        >
          <span>View All Listings</span>
          <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </div>

      {/* Category Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
        {categories.map((cat) => {
          const Icon = cat.icon;
          return (
            <Link
              key={cat.value}
              to={cat.path}
              className="group relative h-72 w-full rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 block bg-base-200"
            >
              {/* Clear Background Image */}
              <img
                src={cat.bgImage}
                alt={cat.title}
                loading="lazy"
                className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />

              {/* Bottom-only Gradient Scrim (keeps upper photo bright & clear) */}
              <div className="absolute inset-0 bg-linear-to-t from-[#0b1324]/90 via-[#0b1324]/25 to-transparent transition-opacity duration-300 group-hover:from-[#0b1324]/95" />

              {/* Top-left Icon Badge */}
              <div className="absolute top-4 left-4 w-10 h-10 rounded-xl bg-linear-to-r from-blue-600 to-cyan-600 text-white flex items-center justify-center shadow-md transition-transform duration-300 group-hover:scale-105">
                <Icon className="w-5 h-5" />
              </div>

              {/* Bottom Content */}
              <div className="absolute inset-x-0 bottom-0 p-5 text-left">
                <h3 className="text-lg font-bold text-white tracking-tight leading-snug mb-1">
                  {cat.title}
                </h3>
                <p className="text-xs text-slate-300/90 leading-relaxed mb-3">
                  {cat.subtitle}
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 group-hover:text-white transition-colors duration-200">
                  <span>Explore</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
};

export default CategoryCards;
