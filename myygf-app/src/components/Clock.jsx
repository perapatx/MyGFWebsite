

import React, { useState, useEffect } from "react";

const Clock = () => {
  const [timeDiff, setTimeDiff] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const oldDate = new Date("2024-08-30"); // your old date

    const update = () => {
      const now = new Date();
      const diffMs = now - oldDate;

      const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diffMs / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diffMs / (1000 * 60)) % 60);
      const seconds = Math.floor((diffMs / 1000) % 60);

      setTimeDiff({ days, hours, minutes, seconds });
    };

    update(); // run immediately
    const interval = setInterval(update, 1000); // update every second

    return () => clearInterval(interval); // cleanup on unmount
  }, []);

  return (
    <div>
      <h1>
        {timeDiff.days} วัน {timeDiff.hours} ชั่วโมง {timeDiff.minutes} นาที {timeDiff.seconds} วินาทีเล้ยยยย
      </h1>
    </div>
  );
}

export default Clock;