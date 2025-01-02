/** @type {import('next').NextConfig} */
const nextConfig = {
	// rewrites
	rewrites: async () => {
		return [
			{
				source: '/sendaimura2022',
				destination: '/sendaimura2022/index.html',
			},
		];
	},
};

export default nextConfig;
