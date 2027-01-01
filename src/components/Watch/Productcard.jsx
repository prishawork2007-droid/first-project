const ProductCard = ({ watch, liked, onLike, onAdd, onZoom }) => {
  const [failed, setFailed] = useState(0);
  const src = [watch.image, watch.backup].filter(Boolean)[failed];
  return (
    <article className="group h-full bg-white border border-stone-200 rounded-3xl overflow-hidden hover:-translate-y-2 hover:border-amber-600/60 hover:shadow-2xl hover:shadow-stone-900/10 transition duration-300">
      <div className="relative h-64 overflow-hidden bg-stone-100">
        <button onClick={() => onZoom({ name: watch.name, src, watch })} aria-label={`View ${watch.name} full screen`} className="block w-full h-full cursor-zoom-in">
        {src ? (
          <img key={src} src={src} alt={watch.name} loading="lazy" onError={() => setFailed((f) => f + 1)} className="w-full h-full object-cover group-hover:scale-110 transition duration-700" />
        ) : (
          <WatchArt dial={watch.dial} strap={watch.strap} className="w-full h-full py-3 group-hover:scale-110 group-hover:rotate-6 transition duration-700" />
        )}
        </button>
        <span className="absolute top-4 left-4 bg-stone-900 text-amber-100 text-xs font-bold px-3 py-1.5 rounded-full">
          {watch.tag}
        </span>
        <button onClick={onLike} aria-label={`Wishlist ${watch.name}`} aria-pressed={liked} className="absolute top-3 right-3 bg-white p-3 rounded-full text-amber-800 shadow hover:scale-110 transition">
          <Heart size={18} fill={liked ? "currentColor" : "none"} className={liked ? "pop" : ""} />
        </button>
      </div>

      <div className="p-5">
        <div className="flex justify-between text-sm text-stone-500">
          <span>{watch.category}</span>
          <span className="flex items-center gap-1 text-amber-600">
            <Star size={14} fill="currentColor" /> {watch.rating.toFixed(1)}
          </span>
        </div>
        <h3 className="font-bold text-lg mt-2">{watch.name}</h3>
        <div className="flex flex-wrap gap-2 items-baseline mt-2">
          <span className="text-amber-700 font-bold text-xl">{rupee(watch.price)}</span>
          <span className="text-stone-400 line-through text-sm">{rupee(watch.oldPrice)}</span>
          <span className="text-emerald-700 text-xs font-bold">{off(watch)}% OFF</span>
        </div>
        <button onClick={onAdd} className="w-full mt-4 border border-stone-900 text-stone-900 py-3 rounded-xl hover:bg-stone-900 hover:text-white active:scale-95 transition flex items-center justify-center gap-2 font-semibold">
          <ShoppingBag size={18} /> Add To Cart
        </button>
      </div>
    </article>
  );
};
