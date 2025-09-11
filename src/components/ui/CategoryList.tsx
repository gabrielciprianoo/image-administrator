"use client";

interface Category {
  name: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}

export default function CategoryList({
  categories,
  handleCategory,
}: {
  categories: Category[];
  handleCategory: (name: string) => void;
}) {
  return (
    <section className="max-w-3xl mx-auto mb-8 flex flex-wrap gap-3 justify-center">
      {categories.map(({ name, icon: Icon }) => (
        <button
          key={name}
          onClick={() => handleCategory(name)}
          className="flex items-center gap-2 px-5 py-2 text-sm font-medium rounded-lg
                     border border-neutral-200 dark:border-neutral-700 
                     bg-white/80 dark:bg-neutral-900/70
                     text-neutral-700 dark:text-neutral-300
                     hover:border-gray-600 hover:text-gray-600
                     dark:hover:border-sky-200 dark:hover:text-sky-50
                     transition backdrop-blur"
        >
          <Icon className="w-4 h-4" />
          {name}
        </button>
      ))}
    </section>
  );
}
