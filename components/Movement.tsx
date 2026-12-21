export function Movement() {
  return (
    <section className="hidden h-[400px] w-full bg-black lg:block">
      <div className="mx-auto flex h-[300px] w-[95%] justify-between overflow-hidden rounded-[20px] border border-line">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/movement.webp" alt="" className="h-full w-1/4 object-cover" />
        <div className="flex w-1/4 flex-col items-center justify-center text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/movement-star.webp" alt="" className="w-[200px]" />
          <h2 className="text-2xl font-bold">JOIN THE MOVEMENT</h2>
          <p className="text-mute">TAG @STRAY.OFFICIAL TO GET FEATURED</p>
          <p className="text-mute">AND BE PART OF THE CULTURE.</p>
        </div>
        <div className="relative w-1/4">
          <video src="/img/movement.mp4" autoPlay loop muted playsInline preload="none" className="h-full w-full object-fill" />
        </div>
      </div>
    </section>
  );
}
