# Lesson 3.3: Build a Web Map with MapLibre GL J
### Prerequisites
- [] Get `nyc_neighborhood_hydrant_density.geojson` from Lesson 2.3 folder.
- [] tippecanoe installed (tippecanoe --version)
- [] Python 3(*) installed (for local HTTP server)
- [] A modern web brownser (Chrome, Firefox, Safari, or Edge)

### What you'll build
An interactive choropleth web map of NYC hydrant density by neighborhoods, powered by MapLibre GL JS and served from a single PMTiles file -no tile server required.

### Setup
#### Software:
Install tippecanoe (the tool that converts GeoJSON to vector tiles):
- macOS: `brew install tippecanoe`
- Ubuntu/Debian:
    
    **Step 1:** 
            
            wsl
    
    **Step 2:** 
            
            sudo apt upgrade
            sudo apt upgrade -y

    **Step 3:**
    
    Install Git, the compiler, and the required librares:

            sudo apt install -y git build-essential pkg-config libsqlite3-dev zlib1g-dev

    `git` – downloads the source code
    `build-essential` – GCC, G++, make, etc.
    `libsqlite3-dev` – SQLite support
    `zlib1g-dev` – compression library
    `pkg-config` – helps locate installed libraries

    **Step 4:**

    Clone the tippecanoe repository

        $ git clone https://github.com/felt/tippecanoe.git

    Move into the project directory
    
        $ cd tippecanoe
     
    **Step 5:**

    Compile using all available CPU cores:
    
        $ make -j
    
    **Step 6:**

    Install it

        $ sudo make install
    

    **Verify**

    Find tippecanoe location

        $ which tippecanoe

    Should report something similar
    
        $ /usr/local/bin/tippecanoe

    If empty something went wrong. 

    Once installation is done, you can delete this filder

        $ rm -rf tippecanoe

- A tippecanoe Docker image can be built from source and 
executed as a task to automatically install dependencies and 
allow tippecanoe to run on any system supported by Docker.

        $ docker build -t tippecanoe:latest .
        $ docker run -it --rm \
        -v /tiledata:/data \
        tippecanoe:latest \
        tippecanoe --output=/data/output.mbtiles /data/example.geojson

- If running 