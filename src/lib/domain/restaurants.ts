/**
 * Manhattan restaurants at $$$ and above for the city guide, chosen from the
 * MICHELIN Guide (2025 selection and 2026 additions) and long-running New
 * York institutions. Checked against public sources in November 2026; menus,
 * prices and openings change, so confirm before relying on a listing.
 */

export type CityArea = "downtown" | "midtown" | "uptown";
export type Cuisine =
  | "american" | "french" | "italian" | "japanese" | "korean" | "chinese" | "southeast-asian" | "indian"
  | "mediterranean" | "seafood" | "steakhouse" | "mexican" | "latin" | "scandinavian" | "vegetarian";
export type Setting = "tasting-menu" | "chefs-counter" | "elegant" | "lively" | "intimate" | "classic" | "brasserie";

export interface Restaurant {
  name: string;
  neighborhood: string;
  area: CityArea;
  cuisine: Cuisine;
  setting: Setting;
  /** 3 = $$$, 4 = $$$$. */
  price: 3 | 4;
  note: string;
}

export const CUISINES: { value: Cuisine; label: string }[] = [
  { value: "american", label: "American" },
  { value: "french", label: "French" },
  { value: "italian", label: "Italian" },
  { value: "japanese", label: "Japanese" },
  { value: "korean", label: "Korean" },
  { value: "chinese", label: "Chinese" },
  { value: "southeast-asian", label: "Southeast Asian" },
  { value: "indian", label: "Indian" },
  { value: "mediterranean", label: "Mediterranean & Middle Eastern" },
  { value: "seafood", label: "Seafood" },
  { value: "steakhouse", label: "Steakhouse" },
  { value: "mexican", label: "Mexican" },
  { value: "latin", label: "Spanish & Latin American" },
  { value: "scandinavian", label: "Scandinavian" },
  { value: "vegetarian", label: "Vegetarian" },
];

export const SETTINGS: { value: Setting; label: string; description: string }[] = [
  { value: "tasting-menu", label: "Tasting menu", description: "A set sequence of courses, usually the whole evening" },
  { value: "chefs-counter", label: "Chef's counter", description: "A handful of seats facing the chef, often omakase" },
  { value: "elegant", label: "Elegant dining room", description: "Formal service in a grand or polished room" },
  { value: "lively", label: "Lively scene", description: "Buzzing rooms, a crowd and a soundtrack" },
  { value: "intimate", label: "Intimate", description: "Small, quiet rooms for conversation" },
  { value: "classic", label: "New York classic", description: "Institutions with decades of history" },
  { value: "brasserie", label: "Brasserie", description: "Relaxed, all-day French energy" },
];

export const CITY_AREAS: { value: CityArea; label: string }[] = [
  { value: "downtown", label: "Downtown" },
  { value: "midtown", label: "Midtown" },
  { value: "uptown", label: "Uptown" },
];

export const RESTAURANTS: Restaurant[] = [
  {"name": "Eleven Madison Park", "neighborhood": "Flatiron & NoMad", "area": "midtown", "cuisine": "american", "setting": "tasting-menu", "price": 4, "note": "Tasting menu in a soaring Art Deco room on Madison Square Park"},
  {"name": "Le Bernardin", "neighborhood": "Midtown", "area": "midtown", "cuisine": "seafood", "setting": "elegant", "price": 4, "note": "Eric Ripert's landmark for French seafood"},
  {"name": "Per Se", "neighborhood": "Columbus Circle", "area": "midtown", "cuisine": "american", "setting": "tasting-menu", "price": 4, "note": "Thomas Keller's tasting menu overlooking Central Park"},
  {"name": "Jungsik", "neighborhood": "Tribeca", "area": "downtown", "cuisine": "korean", "setting": "tasting-menu", "price": 4, "note": "The restaurant that defined modern Korean fine dining"},
  {"name": "Masa", "neighborhood": "Columbus Circle", "area": "midtown", "cuisine": "japanese", "setting": "chefs-counter", "price": 4, "note": "Omakase at a hinoki counter, among the city's most expensive meals"},
  {"name": "Sushi Sho", "neighborhood": "Midtown East", "area": "midtown", "cuisine": "japanese", "setting": "chefs-counter", "price": 4, "note": "Edomae omakase at a small counter"},
  {"name": "Atera", "neighborhood": "Tribeca", "area": "downtown", "cuisine": "american", "setting": "chefs-counter", "price": 4, "note": "Inventive tasting menu served around an open kitchen counter"},
  {"name": "Atomix", "neighborhood": "Flatiron & NoMad", "area": "midtown", "cuisine": "korean", "setting": "chefs-counter", "price": 4, "note": "Korean tasting menu at a sunken counter"},
  {"name": "Cesar", "neighborhood": "Hudson Square", "area": "downtown", "cuisine": "seafood", "setting": "chefs-counter", "price": 4, "note": "Seafood-led tasting menu at a counter facing the kitchen"},
  {"name": "Chef's Table at Brooklyn Fare", "neighborhood": "Hell's Kitchen", "area": "midtown", "cuisine": "french", "setting": "chefs-counter", "price": 4, "note": "Japanese-influenced French tasting menu at a steel counter"},
  {"name": "Gabriel Kreuther", "neighborhood": "Midtown", "area": "midtown", "cuisine": "french", "setting": "elegant", "price": 4, "note": "Alsatian-inspired cooking facing Bryant Park"},
  {"name": "Jean-Georges", "neighborhood": "Columbus Circle", "area": "midtown", "cuisine": "french", "setting": "elegant", "price": 4, "note": "Jean-Georges Vongerichten's flagship with Central Park views"},
  {"name": "Joo Ok", "neighborhood": "Koreatown", "area": "midtown", "cuisine": "korean", "setting": "tasting-menu", "price": 4, "note": "Seasonal Korean tasting menu"},
  {"name": "Odo", "neighborhood": "Flatiron & NoMad", "area": "midtown", "cuisine": "japanese", "setting": "chefs-counter", "price": 4, "note": "Kaiseki at an intimate counter"},
  {"name": "Saga", "neighborhood": "Financial District", "area": "downtown", "cuisine": "american", "setting": "tasting-menu", "price": 4, "note": "Tasting menu on the 63rd floor with terraces over the harbour"},
  {"name": "Sushi Noz", "neighborhood": "Upper East Side", "area": "uptown", "cuisine": "japanese", "setting": "chefs-counter", "price": 4, "note": "Edomae sushi at a hinoki counter"},
  {"name": "The Modern", "neighborhood": "Midtown", "area": "midtown", "cuisine": "american", "setting": "elegant", "price": 4, "note": "Refined dining room overlooking MoMA's sculpture garden"},
  {"name": "Daniel", "neighborhood": "Upper East Side", "area": "uptown", "cuisine": "french", "setting": "elegant", "price": 4, "note": "Daniel Boulud's grand French dining room"},
  {"name": "Café Boulud", "neighborhood": "Upper East Side", "area": "uptown", "cuisine": "french", "setting": "elegant", "price": 3, "note": "Polished French cooking from the Daniel team"},
  {"name": "Le Coucou", "neighborhood": "SoHo", "area": "downtown", "cuisine": "french", "setting": "elegant", "price": 4, "note": "Classic French cooking in a candlelit room"},
  {"name": "L'Abeille", "neighborhood": "Tribeca", "area": "downtown", "cuisine": "french", "setting": "tasting-menu", "price": 4, "note": "French tasting menu with Japanese precision"},
  {"name": "Le Pavillon", "neighborhood": "Midtown East", "area": "midtown", "cuisine": "seafood", "setting": "elegant", "price": 4, "note": "Daniel Boulud's seafood room under soaring ceilings at One Vanderbilt"},
  {"name": "Aquavit", "neighborhood": "Midtown East", "area": "midtown", "cuisine": "scandinavian", "setting": "elegant", "price": 4, "note": "Nordic fine dining"},
  {"name": "Gramercy Tavern", "neighborhood": "Flatiron & NoMad", "area": "midtown", "cuisine": "american", "setting": "classic", "price": 3, "note": "A New York favourite for seasonal American cooking"},
  {"name": "Union Square Cafe", "neighborhood": "Flatiron & NoMad", "area": "midtown", "cuisine": "american", "setting": "classic", "price": 3, "note": "Danny Meyer's original, warm and dependable"},
  {"name": "Gotham", "neighborhood": "Greenwich Village", "area": "downtown", "cuisine": "american", "setting": "elegant", "price": 3, "note": "The reborn Gotham Bar and Grill"},
  {"name": "Crown Shy", "neighborhood": "Financial District", "area": "downtown", "cuisine": "american", "setting": "lively", "price": 3, "note": "Lively, ambitious cooking in an Art Deco tower"},
  {"name": "Estela", "neighborhood": "Nolita", "area": "downtown", "cuisine": "mediterranean", "setting": "lively", "price": 3, "note": "Small plates and natural wine, always busy"},
  {"name": "Rezdora", "neighborhood": "Flatiron & NoMad", "area": "midtown", "cuisine": "italian", "setting": "lively", "price": 3, "note": "Emilia-Romagna pastas in a buzzy room"},
  {"name": "Torrisi", "neighborhood": "Nolita", "area": "downtown", "cuisine": "italian", "setting": "lively", "price": 4, "note": "New York Italian from the Carbone team"},
  {"name": "Carbone", "neighborhood": "Greenwich Village", "area": "downtown", "cuisine": "italian", "setting": "lively", "price": 4, "note": "Red-sauce glamour and the city's hardest table"},
  {"name": "Don Angie", "neighborhood": "West Village", "area": "downtown", "cuisine": "italian", "setting": "lively", "price": 3, "note": "Italian-American with a modern twist"},
  {"name": "I Sodi", "neighborhood": "West Village", "area": "downtown", "cuisine": "italian", "setting": "intimate", "price": 3, "note": "Tuscan cooking in a small, beloved room"},
  {"name": "Locanda Verde", "neighborhood": "Tribeca", "area": "downtown", "cuisine": "italian", "setting": "lively", "price": 3, "note": "Busy Italian brasserie in the Greenwich Hotel"},
  {"name": "Il Buco", "neighborhood": "NoHo", "area": "downtown", "cuisine": "mediterranean", "setting": "intimate", "price": 3, "note": "Candlelit Mediterranean with a historic wine cellar"},
  {"name": "Cipriani Downtown", "neighborhood": "SoHo", "area": "downtown", "cuisine": "italian", "setting": "lively", "price": 4, "note": "Bellinis and a fashionable, international crowd"},
  {"name": "Sartiano's", "neighborhood": "SoHo", "area": "downtown", "cuisine": "italian", "setting": "lively", "price": 3, "note": "Italian dining room in the Mercer hotel"},
  {"name": "Ci Siamo", "neighborhood": "Hudson Yards", "area": "midtown", "cuisine": "italian", "setting": "lively", "price": 3, "note": "Wood-fired Italian at Manhattan West"},
  {"name": "Marea", "neighborhood": "Columbus Circle", "area": "midtown", "cuisine": "italian", "setting": "elegant", "price": 4, "note": "Coastal Italian and crudo on Central Park South"},
  {"name": "Il Mulino", "neighborhood": "Greenwich Village", "area": "downtown", "cuisine": "italian", "setting": "classic", "price": 4, "note": "Old-school Abruzzese since 1981"},
  {"name": "Balthazar", "neighborhood": "SoHo", "area": "downtown", "cuisine": "french", "setting": "brasserie", "price": 3, "note": "Keith McNally's Parisian brasserie, all day"},
  {"name": "Frenchette", "neighborhood": "Tribeca", "area": "downtown", "cuisine": "french", "setting": "brasserie", "price": 3, "note": "Spirited French brasserie with natural wines"},
  {"name": "Raoul's", "neighborhood": "SoHo", "area": "downtown", "cuisine": "french", "setting": "classic", "price": 3, "note": "Steak au poivre in a SoHo bistro since 1975"},
  {"name": "Le Veau d'Or", "neighborhood": "Upper East Side", "area": "uptown", "cuisine": "french", "setting": "classic", "price": 3, "note": "A 1937 bistro brought back by the Frenchette team"},
  {"name": "Le Rock", "neighborhood": "Midtown", "area": "midtown", "cuisine": "french", "setting": "brasserie", "price": 3, "note": "Art Deco brasserie at Rockefeller Center"},
  {"name": "Café Chelsea", "neighborhood": "Chelsea", "area": "midtown", "cuisine": "french", "setting": "brasserie", "price": 3, "note": "French brasserie in the Hotel Chelsea"},
  {"name": "Marcel at Sotheby's", "neighborhood": "Upper East Side", "area": "uptown", "cuisine": "french", "setting": "brasserie", "price": 3, "note": "Brasserie in the Breuer building"},
  {"name": "Le Chêne", "neighborhood": "West Village", "area": "downtown", "cuisine": "french", "setting": "elegant", "price": 3, "note": "Contemporary Parisian cooking"},
  {"name": "Wild Cherry", "neighborhood": "West Village", "area": "downtown", "cuisine": "french", "setting": "lively", "price": 3, "note": "French dining room at the Cherry Lane Theatre"},
  {"name": "Minetta Tavern", "neighborhood": "Greenwich Village", "area": "downtown", "cuisine": "steakhouse", "setting": "classic", "price": 3, "note": "1937 tavern famed for its Black Label burger and steaks"},
  {"name": "Keens Steakhouse", "neighborhood": "Midtown", "area": "midtown", "cuisine": "steakhouse", "setting": "classic", "price": 3, "note": "Mutton chops and clay pipes since 1885"},
  {"name": "Gallaghers", "neighborhood": "Midtown", "area": "midtown", "cuisine": "steakhouse", "setting": "classic", "price": 3, "note": "Theatre District steakhouse with a window meat locker"},
  {"name": "Smith & Wollensky", "neighborhood": "Midtown East", "area": "midtown", "cuisine": "steakhouse", "setting": "classic", "price": 3, "note": "Classic Midtown steakhouse"},
  {"name": "4 Charles Prime Rib", "neighborhood": "West Village", "area": "downtown", "cuisine": "steakhouse", "setting": "intimate", "price": 4, "note": "Clubby, tiny and very hard to book"},
  {"name": "Hawksmoor", "neighborhood": "Gramercy", "area": "midtown", "cuisine": "steakhouse", "setting": "lively", "price": 3, "note": "British steakhouse in a landmark hall"},
  {"name": "Cote", "neighborhood": "Flatiron & NoMad", "area": "midtown", "cuisine": "korean", "setting": "lively", "price": 3, "note": "Korean steakhouse with tabletop grills"},
  {"name": "The Grill", "neighborhood": "Midtown", "area": "midtown", "cuisine": "american", "setting": "classic", "price": 4, "note": "Mid-century power dining in the Seagram Building"},
  {"name": "The Lobster Club", "neighborhood": "Midtown", "area": "midtown", "cuisine": "japanese", "setting": "lively", "price": 4, "note": "Glamorous Japanese in the Seagram Building"},
  {"name": "The Polo Bar", "neighborhood": "Midtown", "area": "midtown", "cuisine": "american", "setting": "classic", "price": 4, "note": "Ralph Lauren's clubby, see-and-be-seen dining room"},
  {"name": "Indochine", "neighborhood": "NoHo", "area": "downtown", "cuisine": "southeast-asian", "setting": "lively", "price": 3, "note": "French-Vietnamese and a fashion crowd since 1984"},
  {"name": "Nobu Downtown", "neighborhood": "Financial District", "area": "downtown", "cuisine": "japanese", "setting": "lively", "price": 4, "note": "Nobu's signature dishes in a dramatic room"},
  {"name": "Sushi Nakazawa", "neighborhood": "West Village", "area": "downtown", "cuisine": "japanese", "setting": "chefs-counter", "price": 4, "note": "Omakase from a protégé of Jiro Ono"},
  {"name": "Sushi Yasuda", "neighborhood": "Midtown East", "area": "midtown", "cuisine": "japanese", "setting": "chefs-counter", "price": 4, "note": "Minimalist sushi counter near Grand Central"},
  {"name": "Tempura Matsui", "neighborhood": "Midtown East", "area": "midtown", "cuisine": "japanese", "setting": "chefs-counter", "price": 4, "note": "Tempura omakase, piece by piece"},
  {"name": "Joji", "neighborhood": "Midtown East", "area": "midtown", "cuisine": "japanese", "setting": "chefs-counter", "price": 4, "note": "Omakase hidden below One Vanderbilt"},
  {"name": "Kosaka", "neighborhood": "West Village", "area": "downtown", "cuisine": "japanese", "setting": "chefs-counter", "price": 4, "note": "Omakase in a calm West Village room"},
  {"name": "Muku", "neighborhood": "Tribeca", "area": "downtown", "cuisine": "japanese", "setting": "chefs-counter", "price": 4, "note": "Kappo-style counter tasting menu"},
  {"name": "Icca", "neighborhood": "Tribeca", "area": "downtown", "cuisine": "japanese", "setting": "chefs-counter", "price": 4, "note": "Small, serene omakase counter"},
  {"name": "Shion 69 Leonard Street", "neighborhood": "Tribeca", "area": "downtown", "cuisine": "japanese", "setting": "chefs-counter", "price": 4, "note": "Edomae sushi from a Tokyo-trained chef"},
  {"name": "Noda", "neighborhood": "Flatiron & NoMad", "area": "midtown", "cuisine": "japanese", "setting": "chefs-counter", "price": 4, "note": "Omakase with a cocktail lounge attached"},
  {"name": "Noz 17", "neighborhood": "Chelsea", "area": "midtown", "cuisine": "japanese", "setting": "chefs-counter", "price": 4, "note": "Seven-seat omakase from the Sushi Noz team"},
  {"name": "Torien", "neighborhood": "NoHo", "area": "downtown", "cuisine": "japanese", "setting": "chefs-counter", "price": 3, "note": "Yakitori omakase over binchotan"},
  {"name": "Bar Miller", "neighborhood": "East Village", "area": "downtown", "cuisine": "japanese", "setting": "chefs-counter", "price": 4, "note": "Sustainable sushi at an eight-seat counter"},
  {"name": "bōm", "neighborhood": "Flatiron & NoMad", "area": "midtown", "cuisine": "korean", "setting": "chefs-counter", "price": 4, "note": "Korean barbecue tasting at a counter grill"},
  {"name": "Jua", "neighborhood": "Flatiron & NoMad", "area": "midtown", "cuisine": "korean", "setting": "tasting-menu", "price": 4, "note": "Korean tasting menu with charcoal cooking"},
  {"name": "Oiji Mi", "neighborhood": "Flatiron & NoMad", "area": "midtown", "cuisine": "korean", "setting": "tasting-menu", "price": 3, "note": "Contemporary Korean in an elegant room"},
  {"name": "Kochi", "neighborhood": "Hell's Kitchen", "area": "midtown", "cuisine": "korean", "setting": "tasting-menu", "price": 3, "note": "Korean tasting menu built around skewers"},
  {"name": "Mari", "neighborhood": "Hell's Kitchen", "area": "midtown", "cuisine": "korean", "setting": "intimate", "price": 3, "note": "Korean hand-roll tasting menu"},
  {"name": "Noksu", "neighborhood": "Koreatown", "area": "midtown", "cuisine": "korean", "setting": "chefs-counter", "price": 4, "note": "Tiny counter hidden beneath Koreatown"},
  {"name": "Hutong", "neighborhood": "Midtown East", "area": "midtown", "cuisine": "chinese", "setting": "lively", "price": 4, "note": "Northern Chinese in the former Le Cirque space"},
  {"name": "Bridges", "neighborhood": "Chinatown", "area": "downtown", "cuisine": "american", "setting": "intimate", "price": 3, "note": "Seasonal small plates and natural wine"},
  {"name": "Corima", "neighborhood": "Chinatown", "area": "downtown", "cuisine": "mexican", "setting": "intimate", "price": 3, "note": "Mexican cooking with Japanese technique"},
  {"name": "Cosme", "neighborhood": "Flatiron & NoMad", "area": "midtown", "cuisine": "mexican", "setting": "lively", "price": 3, "note": "Enrique Olvera's modern Mexican"},
  {"name": "Elcielo", "neighborhood": "Flatiron & NoMad", "area": "midtown", "cuisine": "latin", "setting": "tasting-menu", "price": 4, "note": "Colombian-rooted tasting menu"},
  {"name": "Casa Mono", "neighborhood": "Gramercy", "area": "midtown", "cuisine": "latin", "setting": "intimate", "price": 3, "note": "Spanish tapas at a busy little counter"},
  {"name": "Semma", "neighborhood": "Greenwich Village", "area": "downtown", "cuisine": "indian", "setting": "lively", "price": 3, "note": "South Indian cooking from the Dhamaka team"},
  {"name": "Dhamaka", "neighborhood": "Lower East Side", "area": "downtown", "cuisine": "indian", "setting": "lively", "price": 3, "note": "Unapologetic regional Indian cooking"},
  {"name": "Shmone", "neighborhood": "Greenwich Village", "area": "downtown", "cuisine": "mediterranean", "setting": "lively", "price": 3, "note": "Israeli cooking from Eyal Shani"},
  {"name": "Avra", "neighborhood": "Midtown East", "area": "midtown", "cuisine": "seafood", "setting": "lively", "price": 3, "note": "Greek seafood in a lively taverna"},
  {"name": "Estiatorio Milos", "neighborhood": "Hudson Yards", "area": "midtown", "cuisine": "seafood", "setting": "elegant", "price": 4, "note": "Greek seafood flown in daily"},
  {"name": "Hav & Mar", "neighborhood": "Chelsea", "area": "midtown", "cuisine": "seafood", "setting": "lively", "price": 3, "note": "Marcus Samuelsson's seafood with art on the walls"},
  {"name": "Huso", "neighborhood": "Tribeca", "area": "downtown", "cuisine": "seafood", "setting": "tasting-menu", "price": 4, "note": "Caviar-led tasting menu"},
  {"name": "Wayan", "neighborhood": "Nolita", "area": "downtown", "cuisine": "southeast-asian", "setting": "lively", "price": 3, "note": "Indonesian flavours with French technique"},
  {"name": "Tatiana", "neighborhood": "Upper West Side", "area": "uptown", "cuisine": "american", "setting": "lively", "price": 3, "note": "Kwame Onwuachi's Afro-Caribbean cooking at Lincoln Center"},
  {"name": "Essential by Christophe", "neighborhood": "Upper West Side", "area": "uptown", "cuisine": "french", "setting": "tasting-menu", "price": 4, "note": "French tasting menu on the Upper West Side"},
  {"name": "63 Clinton", "neighborhood": "Lower East Side", "area": "downtown", "cuisine": "american", "setting": "tasting-menu", "price": 3, "note": "Good-value tasting menu in a small room"},
  {"name": "Dirt Candy", "neighborhood": "Lower East Side", "area": "downtown", "cuisine": "vegetarian", "setting": "intimate", "price": 3, "note": "Vegetable cooking with no tipping"},
  {"name": "Family Meal at Blue Hill", "neighborhood": "Greenwich Village", "area": "downtown", "cuisine": "american", "setting": "intimate", "price": 4, "note": "Farm-driven cooking from the Blue Hill team"},
  {"name": "Frevo", "neighborhood": "Greenwich Village", "area": "downtown", "cuisine": "american", "setting": "chefs-counter", "price": 4, "note": "Tasting counter hidden behind an art gallery"},
  {"name": "The Musket Room", "neighborhood": "Nolita", "area": "downtown", "cuisine": "american", "setting": "intimate", "price": 4, "note": "New Zealand-born chef's tasting menu"},
  {"name": "One White Street", "neighborhood": "Tribeca", "area": "downtown", "cuisine": "american", "setting": "elegant", "price": 4, "note": "Farm-to-table cooking in a Tribeca townhouse"},
  {"name": "Cove", "neighborhood": "Hudson Square", "area": "downtown", "cuisine": "american", "setting": "tasting-menu", "price": 4, "note": "Flynn McGarry's California-inspired menus"},
];
