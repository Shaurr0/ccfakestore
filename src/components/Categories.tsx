import { Button } from "@/components/ui/button";
import { Shirt, Watch, Gem, Laptop } from "lucide-react";

interface CategoriesProps {
  onCategorySelect: (category: string) => void;
  selectedCategory: string;
}

const categoryData = [
  {
    name: "men's clothing",
    icon: Shirt,
    label: "Men's Fashion",
    color: "bg-blue-500/10 hover:bg-blue-500/20 border-blue-500/20",
  },
  {
    name: "women's clothing",
    icon: Gem,
    label: "Women's Fashion",
    color: "bg-pink-500/10 hover:bg-pink-500/20 border-pink-500/20",
  },
  {
    name: "jewelery",
    icon: Watch,
    label: "Jewelry",
    color: "bg-purple-500/10 hover:bg-purple-500/20 border-purple-500/20",
  },
  {
    name: "electronics",
    icon: Laptop,
    label: "Electronics",
    color: "bg-green-500/10 hover:bg-green-500/20 border-green-500/20",
  },
];

export const Categories = ({ onCategorySelect, selectedCategory }: CategoriesProps) => {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-2">Shop by Category</h2>
        <p className="text-muted-foreground">Browse our curated collections</p>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {categoryData.map((category) => {
          const Icon = category.icon;
          const isSelected = selectedCategory === category.name;
          
          return (
            <button
              key={category.name}
              onClick={() => onCategorySelect(category.name)}
              className={`
                p-8 rounded-xl border-2 transition-all duration-200
                ${category.color}
                ${isSelected ? "ring-2 ring-primary ring-offset-2" : ""}
                hover:scale-105 active:scale-95
              `}
            >
              <div className="flex flex-col items-center gap-4">
                <div className="p-4 rounded-full bg-background/50">
                  <Icon className="h-10 w-10" />
                </div>
                <span className="font-semibold text-base">{category.label}</span>
              </div>
            </button>
          );
        })}
      </div>
      
      {selectedCategory && (
        <div className="text-center mt-6">
          <Button
            variant="ghost"
            onClick={() => onCategorySelect("")}
            className="text-sm"
          >
            Clear Filter
          </Button>
        </div>
      )}
    </div>
  );
};
