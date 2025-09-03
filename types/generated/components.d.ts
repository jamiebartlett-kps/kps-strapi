import type { Schema, Struct } from '@strapi/strapi';

export interface CarouselHeroCarousel extends Struct.ComponentSchema {
  collectionName: 'components_carousel_hero_carousels';
  info: {
    displayName: 'Hero Carousel';
  };
  attributes: {
    slides: Schema.Attribute.Component<'carousel.hero-slide', true>;
    speed: Schema.Attribute.Integer;
    uuid: Schema.Attribute.String;
  };
}

export interface CarouselHeroSlide extends Struct.ComponentSchema {
  collectionName: 'components_carousel_hero_slides';
  info: {
    displayName: 'Hero Slide';
  };
  attributes: {
    background: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    title: Schema.Attribute.String;
    uuid: Schema.Attribute.String;
  };
}

export interface PromoPromoBar extends Struct.ComponentSchema {
  collectionName: 'components_promo_promo_bars';
  info: {
    displayName: 'PromoBar';
  };
  attributes: {
    background: Schema.Attribute.String & Schema.Attribute.Required;
    entries: Schema.Attribute.Component<'promo.promo-bar-entry', true>;
  };
}

export interface PromoPromoBarEntry extends Struct.ComponentSchema {
  collectionName: 'components_promo_promo_bar_entries';
  info: {
    displayName: 'PromoBarEntry';
  };
  attributes: {
    icon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    link: Schema.Attribute.String;
    text: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'carousel.hero-carousel': CarouselHeroCarousel;
      'carousel.hero-slide': CarouselHeroSlide;
      'promo.promo-bar': PromoPromoBar;
      'promo.promo-bar-entry': PromoPromoBarEntry;
    }
  }
}
