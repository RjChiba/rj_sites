'use client';

import React from 'react';

// this page simply host static content in /public/sendaimura2022
export default function SendaiMura2022Page() {
	React.useEffect(() => {
	    window.location.href = "/sendaimura2022/index.html";
	}, [])
}