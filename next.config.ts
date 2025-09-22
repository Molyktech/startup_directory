import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images:{
    remotePatterns: [
          {
            protocol: 'https', // Specify the protocol (e.g., 'https')
            hostname: '*', // Specify the exact hostname
           
          },
          
        ],
  },
 
  devIndicators: {
    appIsrStatus: true,
    buildActivity: true,
    buildActivityPosition: "bottom-right",
  },
  
};

export default nextConfig;
