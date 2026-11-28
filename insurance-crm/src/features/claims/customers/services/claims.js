export const fetchCustomers = async ({ pagination, sorting, globalFilter }) => {
  const { pageIndex, pageSize } = pagination;

  console.log("globalFilter", globalFilter);

  const skipVal = pageIndex * pageSize;
  let url = `https://dummyjson.com/users/search?q=${globalFilter}&limit=${pageSize}&skip=${skipVal}`;
  if (sorting?.length) {
    console.log("Sorting", sorting);
    const sortBy = sorting[0].id;
    const sortDesc = sorting[0].desc ? "desc" : "asc";
    const sortStr = `&sortBy=${sortBy}&order=${sortDesc}`;
    url = url + sortStr;
  }

  const res = await fetch(url);
  if (res.ok) {
    const data = await res.json();
    return {
      rows: data?.users,
      rowCount: data?.total,
    };
  } else {
    console.error("Error in fetching users");
    return [];
  }
};

export const fetchUserFromClaimId = async (claimId) => {
  const url = `https://dummyjson.com/users/${claimId}`;
  const res = await fetch(url);
  if (res.ok) {
    const data = await res.json();
    return data;
  } else {
    console.error("Error in fetching users");
    return [];
  }
};
