var APP_DATA = {
  "scenes": [
    {
      "id": "0-dinning--kitchen",
      "name": "Dinning & kitchen",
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
        }
      ],
      "faceSize": 750,
      "initialViewParameters": {
        "yaw": -1.1089553554979261,
        "pitch": 0.0017701114540997764,
        "fov": 1.530401867656775
      },
      "linkHotspots": [
        {
          "yaw": -1.6444801193213472,
          "pitch": 0.36643224556956966,
          "rotation": 5.497787143782138,
          "target": "1-main-point"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-main-point",
      "name": "Main point",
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
        }
      ],
      "faceSize": 750,
      "initialViewParameters": {
        "yaw": -1.5247530460103906,
        "pitch": 0.1853701465566342,
        "fov": 1.530401867656775
      },
      "linkHotspots": [
        {
          "yaw": 1.641099497269125,
          "pitch": 0.415186914126183,
          "rotation": 10.210176124166829,
          "target": "0-dinning--kitchen"
        },
        {
          "yaw": -1.0389649132207257,
          "pitch": 0.2396189746236601,
          "rotation": 3.9269908169872414,
          "target": "2-reception"
        },
        {
          "yaw": -2.2000520484362696,
          "pitch": 0.23445337461120985,
          "rotation": 3.141592653589793,
          "target": "3-living"
        },
        {
          "yaw": 2.8905965376047362,
          "pitch": 0.5502173532071595,
          "rotation": 5.497787143782138,
          "target": "4-guest-bathroom"
        },
        {
          "yaw": -3.138714867610716,
          "pitch": 0.232669076549346,
          "rotation": 0,
          "target": "5-corridor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-reception",
      "name": "Reception",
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
        }
      ],
      "faceSize": 750,
      "initialViewParameters": {
        "yaw": 2.5111445084821167,
        "pitch": 0.05099835403053632,
        "fov": 1.530401867656775
      },
      "linkHotspots": [
        {
          "yaw": 2.08957246750081,
          "pitch": 0.3989046470901485,
          "rotation": 0.7853981633974483,
          "target": "1-main-point"
        },
        {
          "yaw": 2.07804572450829,
          "pitch": 0.21880371962101464,
          "rotation": 3.141592653589793,
          "target": "0-dinning--kitchen"
        },
        {
          "yaw": 2.5377171246874077,
          "pitch": 0.2269277813755881,
          "rotation": 5.497787143782138,
          "target": "4-guest-bathroom"
        },
        {
          "yaw": 2.7105558718491274,
          "pitch": 0.1590829507518059,
          "rotation": 0.7853981633974483,
          "target": "5-corridor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-living",
      "name": "Living",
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
        }
      ],
      "faceSize": 750,
      "initialViewParameters": {
        "yaw": 0.4553780686924753,
        "pitch": 0.016020933802789017,
        "fov": 1.530401867656775
      },
      "linkHotspots": [
        {
          "yaw": 0.7722647665004807,
          "pitch": 0.2751890428404664,
          "rotation": 2.356194490192345,
          "target": "1-main-point"
        },
        {
          "yaw": 1.3276383513913341,
          "pitch": 0.3162692756490486,
          "rotation": 0,
          "target": "4-guest-bathroom"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-guest-bathroom",
      "name": "Guest Bathroom",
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
        }
      ],
      "faceSize": 750,
      "initialViewParameters": {
        "yaw": 0.3167787196119374,
        "pitch": 0.047923875865416576,
        "fov": 1.530401867656775
      },
      "linkHotspots": [
        {
          "yaw": -1.3213711726473694,
          "pitch": 0.6077307497152233,
          "rotation": 0,
          "target": "1-main-point"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-corridor",
      "name": "Corridor",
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
        }
      ],
      "faceSize": 750,
      "initialViewParameters": {
        "yaw": -3.0850166083106867,
        "pitch": 0.06388404412138904,
        "fov": 1.530401867656775
      },
      "linkHotspots": [
        {
          "yaw": 3.1258669204818315,
          "pitch": 0.32144287023768214,
          "rotation": 0,
          "target": "6-shared-bathroom"
        },
        {
          "yaw": -0.003988518780001726,
          "pitch": 0.20377055173549863,
          "rotation": 3.141592653589793,
          "target": "1-main-point"
        },
        {
          "yaw": -3.001201037626977,
          "pitch": 0.39379905762067935,
          "rotation": 1.5707963267948966,
          "target": "8-bedroom-02"
        },
        {
          "yaw": -2.875657595599252,
          "pitch": 0.6030075947534339,
          "rotation": 1.5707963267948966,
          "target": "7-bedroom-01"
        },
        {
          "yaw": 2.8852235337942904,
          "pitch": 0.486633522107514,
          "rotation": 4.71238898038469,
          "target": "10-master-bedroom"
        },
        {
          "yaw": 0.1623169727160434,
          "pitch": 0.3197974513131836,
          "rotation": 1.5707963267948966,
          "target": "4-guest-bathroom"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-shared-bathroom",
      "name": "Shared Bathroom",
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
        }
      ],
      "faceSize": 750,
      "initialViewParameters": {
        "yaw": -0.45216236997538495,
        "pitch": 0.024318314941618624,
        "fov": 1.530401867656775
      },
      "linkHotspots": [
        {
          "yaw": -1.5725617750368244,
          "pitch": 0.3743781939112498,
          "rotation": 0,
          "target": "5-corridor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-bedroom-01",
      "name": "Bedroom 01",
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
        }
      ],
      "faceSize": 750,
      "initialViewParameters": {
        "yaw": 0.014484563378999837,
        "pitch": 0.04223524053701588,
        "fov": 1.530401867656775
      },
      "linkHotspots": [
        {
          "yaw": -1.7591238032748961,
          "pitch": 0.34094621279106363,
          "rotation": 0,
          "target": "5-corridor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-bedroom-02",
      "name": "Bedroom 02",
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
        }
      ],
      "faceSize": 750,
      "initialViewParameters": {
        "yaw": -0.177294016275777,
        "pitch": 0.023215641499463757,
        "fov": 1.530401867656775
      },
      "linkHotspots": [
        {
          "yaw": 1.7992489360451653,
          "pitch": 0.35184565533705836,
          "rotation": 0,
          "target": "5-corridor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "9-dressing",
      "name": "Dressing",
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
        }
      ],
      "faceSize": 750,
      "initialViewParameters": {
        "yaw": 0.7947960901389521,
        "pitch": -0.026513411507107065,
        "fov": 1.530401867656775
      },
      "linkHotspots": [
        {
          "yaw": 1.55665847584189,
          "pitch": 0.358480159808634,
          "rotation": 0,
          "target": "11-bathroom"
        },
        {
          "yaw": -2.5450912028188117,
          "pitch": 0.9834137858521057,
          "rotation": 5.497787143782138,
          "target": "5-corridor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "10-master-bedroom",
      "name": "Master Bedroom",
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
        }
      ],
      "faceSize": 750,
      "initialViewParameters": {
        "yaw": 0.742996279974351,
        "pitch": 0.004950748689502404,
        "fov": 1.530401867656775
      },
      "linkHotspots": [
        {
          "yaw": 2.2110108128952213,
          "pitch": 0.3681544995892061,
          "rotation": 0.7853981633974483,
          "target": "5-corridor"
        },
        {
          "yaw": 1.8884675378860205,
          "pitch": 0.3181000361285484,
          "rotation": 5.497787143782138,
          "target": "9-dressing"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "11-bathroom",
      "name": "Bathroom",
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
        }
      ],
      "faceSize": 750,
      "initialViewParameters": {
        "yaw": -0.46827348940027136,
        "pitch": -0.02024704025709667,
        "fov": 1.530401867656775
      },
      "linkHotspots": [
        {
          "yaw": -1.5781351129389218,
          "pitch": 0.3671166543034037,
          "rotation": 0,
          "target": "10-master-bedroom"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Building N 3 Bedrooms",
  "settings": {
    "mouseViewMode": "qtvr",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
