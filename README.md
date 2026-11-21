# PolyTrack (inspired remake)

PolyTrack is a track racing game made by Kodub using Three JS. This remake is not a complete copy of the official version of PolyTrack but instead an inspired version made to look almost identical to the original version. For concerns about this remake regarding DMCA and more information about it please see below.

If you plan on implementing this on a website or hosting it please leave the credits as is in the source code and add additional credits on the website you are displaying this on. 

## Development

Make sure you have bun or npm installed (bun is preferred).

```
git clone https://github.com/xf8n/PolyTrack.git
cd PolyTrack
bun i && bun run dev
```

## Building (production usage)

```
git clone https://github.com/xf8n/PolyTrack.git
cd PolyTrack
bun i && bun run dev
```
After running the commands above, get a web server setup like Caddy, Nginx, or Apache2 and set it up to serve /var/www/PolyTrack at a desired domain. After doing that run the commands below (in the PolyTrack directory).

```
mv dist /var/www
mv /var/www/dist /var/www/PolyTrack
```

That's it. You have the PolyTrack remake hosted assuming that you setup your web server correctly!

## Updates & Functionallity

This repository will be updated from time to time with updates to make sure that the remake can keep up with the official game of PolyTrack. 

Currently everything is functional including multiplayer and leaderboard stats. The only thing that might not be functional is a few community tracks which can be easily fixed and will be once it comes to our attention.

## Concerns & DMCA

If you have any questions on the remake regarding how it was made and if it is secure please see below.

For DMCA requests and further legal concerns, please see the contact information below instead of going straight to GitHub as I respond there much quicker and it will be easier for both of us.

Email, Discord: xf8n@proton.me, xf8n

