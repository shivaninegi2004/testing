import Container from "@/components/Container/Container";
import { Skeleton } from "@mui/material";

const PageSkeleton = () => {
  return (
    <Container>
      <div className="grid grid-cols-[8fr_4fr] py-8 gap-8">
        <div className="flex flex-col gap-8 w-full">
          <div className="flex w-[100%] h-[200px] border border-[#c7c7c7] p-4 rounded-[8px]">
            <div className="w-[25%] h-full">
              <Skeleton
                variant="rounded"
                sx={{ height: "100%" }}
                className="size-full"
              />
            </div>
            <div className="w-[50%] justify-end flex flex-col px-2  h-full">
              <Skeleton className="" variant="text" height={40} />
              <Skeleton className="" variant="text" height={40} />
              <Skeleton className="" variant="text" height={20} />
              <Skeleton className="mt-6" variant="text" height={20} />
            </div>
          </div>
          <div className="flex w-[100%] h-[200px] border border-[#c7c7c7] p-4 rounded-[8px]">
            <div className="w-[50%] h-full">
              <Skeleton
                variant="rounded"
                sx={{ height: "100%" }}
                className="size-full"
              />
            </div>
            <div className="w-[50%] h-full">
              <Skeleton
                variant="rounded"
                sx={{ height: "100%" }}
                className="size-full"
              />
            </div>
           
          </div>
        </div>
        <div className="border border-[#c7c7c7] rounded-[8px] flex w-[100%] h-full">
          <div className="flex flex-col gap-4 w-full p-4">
            <Skeleton
              variant="rounded"
              sx={{ height: 60 }}
              className="size-full"
            />
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <Skeleton
                  variant="rounded"
                  sx={{ height: 20 }}
                  className="w-[200px]"
                />
                <Skeleton
                  variant="rounded"
                  sx={{ height: 20 }}
                  className="w-[120px]"
                />
              </div>
            </div>
            <Skeleton
              variant="rounded"
              sx={{ height: 280 }}
              className="size-full"
            />
          </div>
        </div>
      </div>
    </Container>
  );
};

export default PageSkeleton;
