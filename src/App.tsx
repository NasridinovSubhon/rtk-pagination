import { useAdDatMutation, useDelImMutation, useDelMutation, useEdDataMutation, useGetDataQuery, useGetIdQuery, useIsComMutation, usePosImMutation } from "./app/todoSlice";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "./components/ui/input";
import { useForm } from "react-hook-form";
import { Button } from "./components/ui/button";
import { useState } from "react";

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"

import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"


const App = () => {

  const [selId, setSelId] = useState(null)

  const { data, isLoading, refetch } = useGetDataQuery();
  const { data: dataID, isLoading: isLoadingID, refetch: refetchID } = useGetIdQuery(selId);


  const [adDa] = useAdDatMutation();
  const [EdDa] = useEdDataMutation();
  const [Del] = useDelMutation();
  const [IsCom] = useIsComMutation();
  const [posIm] = usePosImMutation();
  const [delIm] = useDelImMutation();

  const use_F_Ad = useForm()
  const use_F_Ed = useForm()

  const todos = data?.data || [];

  const handleAdd = (values: any) => {
    const fdAd = new FormData();
    fdAd.append("Name", values.Name);
    fdAd.append("Images", values.Images[0]);
    fdAd.append("Description", values.Description);

    adDa(fdAd).then(() => {
      use_F_Ad.reset();
      refetch();
    });
  };

  const [page, setPage] = useState(1)
  const perPage = 10
  const start = (page - 1) * perPage
  const end = start + perPage
  const currentTodos = todos.slice(start, end)
  const totalPages = Math.ceil(todos.length / perPage);

  function hanEd(ev: any) {
    const obj = {
      name: ev.name,
      id: ev.id,
      description: ev.description
    }
    EdDa(obj)
  }


  function chanIm(e, id) {
    e.preventDefault()
    const fd = new FormData()
    fd.append("Images", e.target["Images"].files[0])
    posIm({ im: fd, id })
  }

  const [cnt, setCnt] = useState(1)

  return (
    <>
      <style>{`
  .cosmic-upload-container {
    display: flex;
    flex-wrap:wrap;
    justify-content: between;
    gap:20px;
    align-items: center;
    margin: 40px auto;
    padding: 20px;
    font-family: 'Courier New', monospace;
    perspective: 1000px;
  }

  .ancient-future-upload {
    position: relative;
    display: inline-block;
    cursor: pointer;
    width: 320px;
    height: 80px;
    border: 2px solid #0ff;
    border-radius: 15px;
    background: rgba(0, 15, 30, 0.6);
    backdrop-filter: blur(8px);
    box-shadow: 
      0 0 30px rgba(0, 255, 255, 0.2),
      inset 0 0 20px rgba(34, 211, 238, 0.1);
    overflow: hidden;
    transition: all 0.4s ease;
    transform-style: preserve-3d;
    transform: translateZ(0) rotateX(1deg);
  }

  .ancient-future-upload:hover {
    box-shadow: 
      0 0 40px rgba(0, 255, 255, 0.4),
      0 0 60px rgba(34, 211, 238, 0.3);
    border-color: #38e5ff;
    transform: translateZ(20px) rotateX(3deg) scale(1.05);
  }

  .hidden-input {
    position: absolute;
    opacity: 0;
    width: 10%;
    height: 70px;
    cursor: pointer;
  }

  .upload-prompt {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    color: #e0f7ff;
    font-size: 14px;
    letter-spacing: 2px;
    text-shadow: 0 0 10px rgba(66, 245, 255, 0.7);
    mix-blend-mode: screen;
    z-index: 2;
  }

  .glitch-line {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 2px;
    background: #ff00ff;
    box-shadow: 0 0 10px #ff00ff, 0 0 20px #ff00ff;
    animation: glitchLine 3s infinite alternate;
    opacity: 0.6;
  }

  .neon-ring {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) scale(0);
    width: 300px;
    height: 60px;
    border: 1px solid #0ff;
    border-radius: 12px;
    box-shadow: 0 0 20px rgba(0, 255, 255, 0.4);
    transition: transform 0.4s ease;
    z-index: 1;
  }

  .ancient-future-upload:hover .neon-ring {
    transform: translate(-50%, -50%) scale(1.1);
    animation: pulse 1.5s infinite alternate;
  }

  @keyframes glitchLine {
    0% { transform: translateX(-100%); opacity: 0.3; }
    50% { opacity: 0.8; }
    100% { transform: translateX(100%); opacity: 0.3; }
  }

  @keyframes pulse {
    from { box-shadow: 0 0 20px rgba(0, 255, 255, 0.4); }
    to { box-shadow: 0 0 40px rgba(34, 211, 238, 0.8), 0 0 60px rgba(0, 255, 255, 0.5); }
  }

  .hidden-input:valid + .upload-prompt::after {
    content: ' ● Podklyuchenie aktivirovano';
    color: #00ff9d;
    font-size: 10px;
    position: absolute;
    bottom: 8px;
    left: 50%;
    transform: translateX(-50%);
    text-shadow: 0 0 5px rgba(0, 255, 157, 0.7);
  }
      `}</style>

      {isLoading &&
        <div className={`w-12 h-12 relative animate-spin`}>
          <div className="absolute w-full h-full rounded-full border-4 border-t-transparent border-blue-500"></div>
          <div className="absolute w-full h-full rounded-full border-4 border-t-transparent border-red-500 rotate-90"></div>
          <div className="absolute w-full h-full rounded-full border-4 border-t-transparent border-yellow-500 rotate-180"></div>
          <div className="absolute w-full h-full rounded-full border-4 border-t-transparent border-green-500 rotate-270"></div>
        </div>
      }

      <Button onClick={() => refetch()}>
        Refetch
      </Button>

      <Dialog>
        <DialogTrigger asChild>
          <Button variant="default">Post</Button>
        </DialogTrigger>
        <DialogContent>
          <form
            onSubmit={use_F_Ad.handleSubmit(handleAdd)}
            className="space-y-4" >
            <DialogHeader>
              <DialogTitle>Create Todo</DialogTitle>
            </DialogHeader>
            <Input {...use_F_Ad.register("Name")} placeholder="Name" />
            <Input {...use_F_Ad.register("Images")} type="file" />
            <Input {...use_F_Ad.register("Description")} placeholder="Description" />
            <Button type="submit" className="w-full">Save</Button>
          </form>
        </DialogContent>
      </Dialog>

      <div className="flex justify-between items-center flex-wrap gap-6 mt-[60px]">
        {currentTodos.map((e: any) => (
          <div
            key={e.id}
            className="p-4 rounded-xl border border-gray-200 shadow-sm hover:shadow-lg transition w-[18%] relative ">
            <Drawer>
              <DrawerTrigger>
                <div
                  onClick={() => setSelId(e.id)}
                  className="w-full rounded-b-2xl h-[70px]  absolute top-0 z-0 left-0 cursor-pointer bg-gradient-to-r  to-blue-200 " > </div>
              </DrawerTrigger>
              <DrawerContent>
                <DrawerHeader>
                  <DrawerTitle>Are you absolutely sure?</DrawerTitle>
                  <DrawerDescription>
                    {dataID?.data?.name}
                    {dataID?.data?.id}
                    {dataID?.data?.images.map((el) => {
                      return <div>
                        <img src={`http://37.27.29.18:8001/images/${el.imageName}`} alt="" className="m-auto w-[80px] h-[80px]" />
                        <button
                          onClick={() => delIm(el.id)}
                        > delete </button>
                      </div>
                    })}

                  </DrawerDescription>
                </DrawerHeader>
                <DrawerFooter>
                  <DrawerClose>
                    <Button variant="outline">Cancel</Button>
                  </DrawerClose>
                </DrawerFooter>
              </DrawerContent>
            </Drawer>
            <div className="z-10">
              <h3 className="font-semibold text-lg">{e.name.slice(0, 6)}</h3>
              <p className="text-sm text-gray-600">{e.description.slice(0, 6)}</p>
              <button
                className="block"
                onClick={() => IsCom(e.id)}
              >{e.isCompleted ? "🟢" : "🔴"}</button>
            </div>

            <Dialog>
              <DialogTrigger className="w-full">
                <img src={`http://37.27.29.18:8001/images/${e?.images[0]?.imageName}`} alt={e.name} className=" w-full max-w-[50%] min-h-[80px] h-auto max-h-[80px]  object-cover rounded-bl-[20px] m-auto mt-2 transition-all duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1.5)] group-hover:scale-110 hover:animate-bounce active:animate-ping hover:shadow-[0_0_20px_5px_rgba(34,211,238,0.3)] border border-cyan-400/20 cursor-pointer backdrop-blur-[1px] hover:brightness-105 hover:contrast-110 hover:backdrop-blur-[2px] active:scale-95 "
                  style={{ filter: "drop-shadow(0 0 5px rgba(34, 211, 238, 0.2))", }} />
              </DialogTrigger>
              <DialogContent>
                <form onSubmit={(el) => chanIm(el, e.id)}>
                  <DialogHeader>
                    <DialogTitle>Are you absolutely sure?</DialogTitle>
                    <div class="cosmic-upload-container">
                      {Array.from({ length: cnt }).map((_, i) => (
                        <label class="ancient-future-upload">
                          <input type="file" name="Images" accept="image/*" class="hidden-input" className="text-gray-500" />
                          <span class="glitch-line"></span>
                          <span class="neon-ring"></span>
                        </label>
                      ))}
                    </div>
                    <button onClick={() => setCnt(cnt + 1)}> + </button>
                  </DialogHeader>
                  <input type="text" name="" id="" />
                  <button type="submit"> Save Image </button>
                </form>
              </DialogContent>
            </Dialog>

            <div className="flex items-center gap-2 mt-3">

              <Button
                onClick={() => Del(e.id)}
                size="sm" variant="destructive">Delete</Button>

              <Dialog>
                <DialogTrigger>
                  <Button size="sm" variant="secondary">Edit</Button>
                </DialogTrigger>
                <DialogContent>
                  <form onSubmit={use_F_Ed.handleSubmit(hanEd)}>

                    <DialogHeader>
                      <DialogTitle>Are you absolutely sure?</DialogTitle>
                      <Input {...use_F_Ed.register("name")} defaultValue={e.name} />
                      <Input {...use_F_Ed.register("description")} defaultValue={e.description} />
                      <Input type="hidden" {...use_F_Ed.register("id")} defaultValue={e.id} />
                      <Button type="submit">
                        SAVE EDIT
                      </Button>
                    </DialogHeader>

                  </form>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        ))}
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              />
            </PaginationItem>

            {Array.from({ length: totalPages }).map((_, i) => (
              <PaginationItem key={i}>
                <PaginationLink
                  isActive={page === i + 1}
                  onClick={() => setPage(i + 1)}
                >
                  {i + 1}
                </PaginationLink>
              </PaginationItem>
            ))}

            <PaginationItem>
              <PaginationNext
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </>
  );
};

export default App;

