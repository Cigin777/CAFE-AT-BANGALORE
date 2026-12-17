var APP_DATA = {
  "scenes": [
    {
      "id": "0-cash-counter",
      "name": "CASH COUNTER",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 0.8332183935398663
      },
      "linkHotspots": [
        {
          "yaw": 1.3998818718093702,
          "pitch": 0.09284977575070741,
          "rotation": 0,
          "target": "1-cafe-view-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-cafe-view-1",
      "name": "CAFE VIEW 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.1517310555882574,
        "pitch": 0.061325142649719666,
        "fov": 0.8079763461426874
      },
      "linkHotspots": [
        {
          "yaw": 0.1194808286587552,
          "pitch": 0.0011648932931862532,
          "rotation": 0,
          "target": "2-cafe-view-2"
        },
        {
          "yaw": 3.0720237029282202,
          "pitch": 0.02605215587495735,
          "rotation": 1.5707963267948966,
          "target": "0-cash-counter"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-cafe-view-2",
      "name": "CAFE VIEW 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.09651333759018499,
        "pitch": 0.09828067596778212,
        "fov": 0.9977184844957431
      },
      "linkHotspots": [
        {
          "yaw": 3.114073089704748,
          "pitch": 0.29757898095532553,
          "rotation": 0,
          "target": "1-cafe-view-1"
        },
        {
          "yaw": 3.1153233050678164,
          "pitch": 0.057512464684851494,
          "rotation": 0,
          "target": "0-cash-counter"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "CAFE",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
