const nama = `{"nama" : "andi",
              "umur" : "20",
              "makananFavorit" : ["nasigoreng", "cumi bakar", "ayam goreng"],
              "minumanFavorit" : ["matcha", "green tea",
              "americano    "
              ]}`

              try {
                const parse = JSON.parse(nama)
                console.log(parse.makananFavorit[1]);
              } catch (error) {
                console.error("pasrsing JSON gagal",error.message);
              }

