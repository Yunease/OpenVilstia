import type {
	ExpressiveCodeConfig,
	FriendConfig,
	LicenseConfig,
	NavBarConfig,
	ProfileConfig,
	SidebarWidgetConfig,
	SiteConfig,
} from "./types/config";
import { LinkPreset } from "./types/config";

export const siteConfig: SiteConfig = {
	title: "My Blog", // 替换为你的博客标题
	subtitle: "A personal blog", // 替换为你的博客副标题
	lang: "zh_CN",
	themeColor: {
		hue: 125,
		fixed: false,
	},
	banner: {
		enable: true,
		src: "assets/images/topImg.png",
		position: "center",
		credit: {
			enable: true,
			text: "Sunset",
			url: "",
		},
	},
	toc: {
		enable: true,
		depth: 2,
	},
	favicon: [],
};

export const navBarConfig: NavBarConfig = {
	links: [
		LinkPreset.Home,
		LinkPreset.Archive,
		LinkPreset.Social,
		LinkPreset.Silhouette,
		{
			name: "GitHub",
			url: "https://github.com/your-username/your-repo",
			external: true,
		},
	],
};

export const profileConfig: ProfileConfig = {
	avatar: "assets/images/qinlin.png",
	name: "Your Name",
	bio: "Your bio here",
	links: [
		{
			name: "GitHub",
			icon: "fa6-brands:github",
			url: "https://github.com/your-username",
		},
	],
};

export const licenseConfig: LicenseConfig = {
	enable: true,
	name: "CC BY-NC-SA 4.0",
	url: "https://creativecommons.org/licenses/by-nc-sa/4.0/",
};

export const expressiveCodeConfig: ExpressiveCodeConfig = {
	// Note: Some styles (such as background color) are being overridden, see the astro.config.mjs file.
	// Please select a dark theme, as this blog theme currently only supports dark background color
	theme: "github-dark",
};

export const Stime = {
	title: "My Blog",
	description: "",
	buildTime: "2026-01-24 22:39:17",
};

export const sidebarConfig: SidebarWidgetConfig = {
	profile: true,
	siteAge: true,
	blogStats: true,
	visitStats: true,
	categories: true,
	collections: true,
	tags: true,
};

export const friendsConfig: FriendConfig[] = [
	// 在这里添加你的友链信息
	// 示例: { name: "朋友名称", avatar: "https://example.com/avatar.png", url: "https://example.com", bio: "个人签名" }
];
