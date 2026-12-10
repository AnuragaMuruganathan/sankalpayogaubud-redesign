'use client';

import { useState } from 'react';
import Img from './Img';
import Icon from './Icon';

/** Map loads on request: the Google Maps embed alone weighs about 2.2 MB. */
export default function MapEmbed({ src, address, img }: { src: string; address: string; img: string }) {
  const [on, setOn] = useState(false);
  if (on) {
    return <iframe src={src} title="Map to Sankalpa Yoga Ubud in Sayan" referrerPolicy="no-referrer-when-downgrade" />;
  }
  return (
    <div className="map-ph">
      <Img name={img} alt="Entrance of Sankalpa Yoga Ubud in Sayan" sizes="(min-width: 1024px) 1280px, 160vw" />
      <div className="map-card">
        <p><Icon name="pin" size={20} />{address}</p>
        <button type="button" className="btn btn-light" onClick={() => setOn(true)}>
          Show map <Icon name="arrow" size={18} />
        </button>
      </div>
    </div>
  );
}
