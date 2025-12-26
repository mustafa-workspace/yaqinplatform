
export enum navLinks {
    home = "/",
    about = "/about",
    mission = "/mission",
    courses = "/courses",
    articles = "/articles",
    news = "/news",
}

export enum SocialLinks {
    facebook = "https://www.facebook.com/yaqinplatform",
    twitter = "https://twitter.com/yaqinplatform",
    instagram = "https://www.instagram.com/yaqinplatform",
    linkedin = "https://www.linkedin.com/company/yaqinplatform",
    youtube = "https://www.youtube.com/yaqinplatform",
}

export const NAV_ITEMS = [
    { name: "الرئيسية", href: navLinks.home },
    { name: "من نحن", href: navLinks.about },
    { name: "رسالتنا", href: navLinks.mission },
    { name: "الدورات", href: navLinks.courses },
    { name: "المقالات", href: navLinks.articles },
    { name: "ما الجديد", href: navLinks.news },
];