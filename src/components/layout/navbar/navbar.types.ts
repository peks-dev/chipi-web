export type NavLink = {
   href: string;
   label: string;
};

export type FooterLink = NavLink & {
   external?: boolean;
};

export type FooterSection = {
   title: string;
   links: FooterLink[];
};
