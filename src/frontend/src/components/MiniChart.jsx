import React, { useEffect, useRef, memo } from 'react';

const MiniChart = memo(({ symbol }) => {
  const containerRef = useRef();

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-mini-symbol-overview.js";
    script.type = "text/javascript";
    script.async = true;
    script.innerHTML = JSON.stringify({
      "symbol": symbol,
      "width": "100%",
      "height": "100%",
      "locale": "es",
      "dateRange": "1D",
      "colorTheme": "dark",
      "trendLineColor": "rgba(34, 197, 94, 1)",
      "underLineColor": "rgba(34, 197, 94, 0.1)",
      "isTransparent": true,
      "autosize": true,
    });

    if (containerRef.current) {
      containerRef.current.innerHTML = "";
      containerRef.current.appendChild(script);
    }
  }, [symbol]);

  return (
    <div style={{ height: '120px', width: '100%' }} ref={containerRef}>
      <div className="tradingview-widget-container__widget"></div>
    </div>
  );
});

export default MiniChart;