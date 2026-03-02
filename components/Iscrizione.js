export default function Iscrizione() {
    return (
      <>
        <div class="flex items-center justify-center h-screen bg-zinc-700">
          <div class="bg-zinc-800 p-2 mx-6 rounded-2x1">
            <div class="flex flex-col md:flex-row rounded-1-x1">
              <img
                src="images/indiana.png"
                alt=""
                class="object-fit rounded-xl h-80 md:h-64 md:rounded-1-x1 md:rounded-r-none transform hover:scale-105 hover:rounded-x1 duration-200"
              />
  
              <div class="p-6 md:p-12">
                <h2 class="font-serif mb-5 text-4xl font-bold text-white">
                Ricevi suggerimenti su retrogaming e classic gaming nella tua inbox.
                </h2>
  
                <p class="max-w-sm mb-12 font-sans font-light text-white">
                Gioca meglio e scopri i classici senza tempo. Iscriviti alla newsletter di Retrogaming Italia!
                </p>
  
                <div class="flex flex-col mt-5 space-y-4 md:space-x-3 md:flex-row md:space-y-0">
                  <input
                    type="text"
                    placeholder="Enter your email address"
                    class="p-2 px-4 text-center text-black  border border-zinc-600 placeholder:text-xs placeholder:text-center md:text-left placeholder:md:text-left focus:outline-none"
                  />
                  <button class="px-5 py-3 text-xs rounded-md text-white font-bold bg-cyan-700  hover:text-black duration-500">
                    {" "}
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }
  