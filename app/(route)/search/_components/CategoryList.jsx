"use client"
import GlobalApi from '@/app/_services/GlobalApi';
import React, { useEffect, useState } from 'react'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import Link from 'next/link';
import { usePathname } from 'next/navigation';

function CategoryList() {
  const [categoryList, setCategoryList] = useState([]);
  const params = usePathname();
  const category = decodeURIComponent(params.split('/')[2] || '');

  useEffect(() => {
    getCategoryList();
  }, []);

  const getCategoryList = () => {
    GlobalApi.getCategory().then((resp) => {
      setCategoryList(resp.data);
    });
  };

  return (
    <div className='mt-5 flex flex-col'>
      <Command>
        <CommandInput placeholder="Search category..." />
        <CommandList className="overflow-visible">
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Categories">
            {categoryList &&
              categoryList.map((item, index) => (
                <CommandItem key={index}>
                  <Link
                    href={'/search/' + item.Name}
                    className={`p-2 flex gap-2
                                        text-[14px] text-blue-600 items-center
                                        rounded-md cursor-pointer w-full
                                        ${category === item.Name && 'bg-blue-100'}
                                        `}
                  >
                    <span className='text-lg'>{item.Icon}</span>
                    <label className='cursor-pointer'>{item.Name}</label>
                  </Link>
                </CommandItem>
              ))}
          </CommandGroup>
        </CommandList>
      </Command>
    </div>
  );
}

export default CategoryList;