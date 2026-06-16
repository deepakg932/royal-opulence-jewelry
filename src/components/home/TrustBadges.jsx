import React from "react";
import { Shield, Gem, Truck, Repeat } from "lucide-react";
import { trustBadges } from "../../utils/constants";

const iconMap = { Shield, Gem, Truck, Repeat };

const TrustBadges = () => {
  return (
    <section className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {trustBadges.map((badge, idx) => {
          const Icon = iconMap[badge.icon];
          return (
            <div key={idx} className="text-center p-4 gold-border rounded-xl">
              <Icon className="mx-auto text-secondary mb-2" size={32} />
              <h3 className="font-heading gold-text">{badge.title}</h3>
              <p className="text-xs text-textLight/60">{badge.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default TrustBadges;
