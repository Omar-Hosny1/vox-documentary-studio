import React from 'react';
import { EvidenceCorkboard } from '../components/vox';

export const Scene03Corkboard: React.FC = () => {
  return (
    <EvidenceCorkboard
      documents={[
        {
          id: 'doc-a',
          title: 'INTERNAL MEMO #402',
          dateStamp: 'FILE // OCT 18 1974',
          excerpt:
            'Distribution logs confirm the revised directive bypassed public review before Q4.',
          highlightedLine: 'Paragraph 4: "Hold release until board sign-off."',
          x: 780,
          y: 960,
          width: 640,
          rotation: -3.2,
          pinColor: '#B8292F',
        },
        {
          id: 'doc-b',
          title: 'SHIPPING MANIFEST',
          dateStamp: 'PORT REGISTRY • DOCK 7',
          excerpt:
            'Cross-referenced customs receipts match the exact dates listed in Exhibit A.',
          x: 1180,
          y: 1380,
          width: 560,
          rotation: 4.5,
          pinColor: '#F4D03F',
        },
      ]}
      connections={[['doc-a', 'doc-b']]}
      cameraKeyframes={[
        { frame: 0, x: 960, y: 1160, scale: 0.84, rotate: -1.6 },
        { frame: 36, x: 790, y: 1030, scale: 1.24, rotate: 0.6 },
        { frame: 68, x: 790, y: 1015, scale: 1.29, rotate: 0.2 },
      ]}
      stampText="CONFIDENTIAL"
      stampFrame={24}
      stampPosition={{ x: 890, y: 785, rotation: -11 }}
      circleAnnotation={{
        x: 472,
        y: 942,
        width: 580,
        height: 160,
        startFrame: 12,
        durationFrames: 18,
        rotation: -3,
      }}
    />
  );
};
