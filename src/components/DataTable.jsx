import { DataGrid } from '@mui/x-data-grid';
import Paper from '@mui/material/Paper';
import { useEffect, useMemo, useState } from 'react';

import IconButton from '@mui/material/IconButton';

import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import { colors } from '@mui/material';
import { getTree } from '../services/Service';

export default function DataTable() {

    const [expandedRows, setExpandedRows] = useState([]);
    const [treeData, setTreeData] = useState([]);
    const [loading, setLoading] = useState(false);

    //create load function
    const loadTree = async () => {
        try {
            setLoading(true);

            const data = await getTree.list();
            setTreeData(data.data.data);

        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }

    //Load data on page load
    useEffect(() => {
        loadTree();
    }, []);

    const handleExpand = (id) => {

        setExpandedRows((prev) =>
            prev.includes(id)
                ? prev.filter((rowId) => rowId !== id)
                : [...prev, id]
        );
    };

    const handleRowClick = ( params) => {
        console.log("Selected Row");

        console.log(params.row);

    };

    const handleDelete = async (id) => {

        try {

            await deletePackage(id);

            // await loadTree();

        } catch (error) {

            console.error(error);

        }

    };

    const handleEdit =(row) => {

        console.log("Edit Row");

        console.log(row);

    };

    const handleAddChild = (parentId) => {

        console.log("Parent:",parentId);

    };

    const columns = [
        {
            field: 'expand',
            headerName: '',
            width: 70,
            sortable: false,
            renderCell: (params) => {

                if (!params.row.children?.length) {
                    return null;
                }

                return (
                    <IconButton
                        onClick={() => handleExpand(params.row.id)}
                    >
                        {
                            expandedRows.includes(params.row.id)
                                ? <KeyboardArrowUpIcon />
                                : <KeyboardArrowDownIcon />
                        }
                    </IconButton>
                );
            },
        },

        {
            field: 'Bezeichnung',
            headerName: 'Bezeichnung',
            width: 250,
            color: 'black',
            renderCell: (params) => (

                <div
                    style={{
                        paddingLeft: `${params.row.level * 30}px`,
                        fontWeight: params.row.children?.length
                            ? 'bold'
                            : 'normal',
                    }}
                >
                    {params.value}
                </div>
            ),
        },

        {
            field: 'Kurztext',
            headerName: 'Kurztext',
            width: 220,
        },

        {
            field: 'KGR',
            headerName: 'KGR',
            width: 100,
        },

        {
            field: 'Vergabeeinheit',
            headerName: 'Vergabeeinheit',
            width: 150,
        },

        {
            field: 'Status',
            headerName: 'Status',
            width: 140,
        },

        {
            field: 'Kalkulation',
            headerName: 'Kalkulation',
            width: 120,
        },

        {
            field: 'Risikoabs',
            headerName: 'Risiko abs',
            width: 120,
        },

        {
            field: 'Risikorel',
            headerName: 'Risiko rel',
            width: 120,
        },

        {
            field: 'Vergabe',
            headerName: 'Vergabe',
            width: 120,
        },

        {
            field: 'Budget',
            headerName: 'Budget',
            width: 120,
        },

        {
            field: 'Ausgaben',
            headerName: 'Ausgaben',
            width: 120,
        },

        {
            field: 'Prognose',
            headerName: 'Prognose',
            width: 120,
        },
        // {
        //     field: "add",
        //     headerName: "Add Child",
        //     width: 120,
        //     renderCell: (params) => (
        //         <button
        //             onClick={() =>
        //                 handleAddChild(
        //                     params.row.id
        //                 )
        //             }

        //         >
        //             +
        //         </button>
        //     )
        // },
        // {
        //     field: "edit",
        //     headerName: "Edit",
        //     width: 120,
        //     renderCell: (params) => (
        //         <button
        //             onClick={() =>
        //                 handleEdit(
        //                     params.row
        //                 )
        //             }
        //         >
        //             Edit
        //         </button>
        //     )
        // },
        // {
        //     field: "delete",
        //     headerName: "Delete",
        //     width: 120,
        //     renderCell: (params) => (
        //         <button
        //             onClick={() =>
        //                 handleDelete(
        //                     params.row.id
        //                 )
        //             }
        //         >
        //             Delete
        //         </button>
        //     )
        // }
    ];

    // const originalRows = [

    //     {
    //         id: 1,
    //         Bezeichnung: 'WP01',
    //         Kurztext: 'Decken',
    //         KGR: '350',
    //         Vergabeeinheit: 'VE01',
    //         Status: 'vergeben',
    //         Kalkulation: 18000,
    //         Risikoabs: 2000,
    //         Risikorel: 0.05,
    //         Vergabe: 17900,
    //         Budget: 18000,
    //         Ausgaben: 18000,
    //         Prognose: 17900,

    //         children: [
    //             {
    //                 id: 11,
    //                 Bezeichnung: 'WP01.01',
    //                 Kurztext: 'Deckenbeläge',
    //                 KGR: '352',
    //                 Vergabeeinheit: 'VE01',
    //                 Status: 'vergeben',
    //                 Kalkulation: 10000,
    //                 Risikoabs: 1000,
    //                 Risikorel: 0.05,
    //                 Vergabe: 9890,
    //                 Budget: 10000,
    //                 Ausgaben: 10000,
    //                 Prognose: 9890,

    //                 children: [
    //                     {
    //                         id: 111,
    //                         Bezeichnung: 'WP01.01.01',
    //                         Kurztext: 'Bodenbelag Fliesen allgemein',
    //                         KGR: '353',
    //                         Vergabeeinheit: 'VE01',
    //                         Status: 'vergeben',
    //                         Kalkulation: 5000,
    //                         Risikoabs: 500,
    //                         Risikorel: 0.03,
    //                         Vergabe: 4800,
    //                         Budget: 5000,
    //                         Ausgaben: 4500,
    //                         Prognose: 4900,
    //                     },

    //                     {
    //                         id: 112,
    //                         Bezeichnung: 'WP01.01.02',
    //                         Kurztext: 'Bodenbelag Laminat',
    //                         KGR: '354',
    //                         Vergabeeinheit: 'VE01',
    //                         Status: 'vergeben',
    //                         Kalkulation: 5000,
    //                         Risikoabs: 400,
    //                         Risikorel: 0.02,
    //                         Vergabe: 0,
    //                         Budget: 5000,
    //                         Ausgaben: 0,
    //                         Prognose: 5100,
    //                     },
    //                     {
    //                         id: 113,
    //                         Bezeichnung: 'WP01.01.03',
    //                         Kurztext: 'Bodenbelag Bäder',
    //                         KGR: '354',
    //                         Vergabeeinheit: 'VE01',
    //                         Status: 'vergeben',
    //                         Kalkulation: 5000,
    //                         Risikoabs: 400,
    //                         Risikorel: 0.02,
    //                         Vergabe: 0,
    //                         Budget: 5000,
    //                         Ausgaben: 0,
    //                         Prognose: 5100,
    //                     },
    //                     {
    //                         id: 114,
    //                         Bezeichnung: 'WP01.01.04',
    //                         Kurztext: 'Bodenbelag Ausgleich, ggf. Estrich',
    //                         KGR: '354',
    //                         Vergabeeinheit: 'VE01',
    //                         Status: 'vergeben',
    //                         Kalkulation: 5000,
    //                         Risikoabs: 400,
    //                         Risikorel: 0.02,
    //                         Vergabe: 0,
    //                         Budget: 5000,
    //                         Ausgaben: 0,
    //                         Prognose: 5100,
    //                     },
    //                 ],
    //             },
    //         ],
    //     },

    //     {
    //         id: 2,
    //         Bezeichnung: 'WP02',
    //         Kurztext: 'Außenwände',
    //         KGR: '330',
    //         Vergabeeinheit: '',
    //         Status: 'offen',
    //         Kalkulation: 62000,
    //         Risikoabs: 5100,
    //         Risikorel: 0.05,
    //         Vergabe: 0,
    //         Budget: 14000,
    //         Ausgaben: 0,
    //         Prognose: 62255,

    //         children: [
    //             {
    //                 id: 21,
    //                 Bezeichnung: 'WP02.01',
    //                 Kurztext: 'Außenwandbekleidungen',
    //                 KGR: '335',
    //                 Vergabeeinheit: '',
    //                 Status: 'offen',
    //                 Kalkulation: 42000,
    //                 Risikoabs: 3100,
    //                 Risikorel: 0.05,
    //                 Vergabe: 0,
    //                 Budget: 6000,
    //                 Ausgaben: 0,
    //                 Prognose: 42155,
    //             },
    //         ],
    //     },
    // ];

    const flattenRows = (items,level = 0) => {
        let result = [];

        items.forEach((item) => {

            const hasChildren = item.children && item.children.length > 0;
            
            result.push({
                ...item,
                Bezeichnung: item.bezeichnung,
                KGR: item.kgr,
                Vergabeeinheit: item.vergabeeinheit,
                Status: item.status,
                Risikorel:  item.risiko_rel,
                Kurztext:item.kurztext,
                Kalkulation:item.kalkulation,
                Risikoabs:item.risiko_abs,
                Budget:item.budget,
                Vergabe:item.vergabe,
                Ausgaben:item.ausgaben,
                Prognose:item.prognose,
                level,
                isParent: hasChildren,
            });

            if (hasChildren && expandedRows.includes(item.id)) {

                result.push(
                    ...flattenRows( item.children,level + 1 )
                );
            }
        });

        return result;
    };
    const rows = useMemo(() => {
        if (!treeData.length) return [];
        console.log(treeData);
        
        return flattenRows(treeData);

    }, [expandedRows, treeData]);

    const paginationModel = {
        page: 0,
        pageSize: 10,
    };

    return (

        <Paper className='my-5'
            sx={{
                height: 350,
                width: '100%',
            }}
        >

            <DataGrid
                loading={loading}
                rows={rows}
                columns={columns}
                initialState={{
                    pagination: {
                        paginationModel,
                    },
                }}
                onRowClick={handleRowClick}
                sx={{
                    '& .MuiDataGrid-columnHeaders': {
                        fontWeight: 'bold',
                    },

                    '& .MuiDataGrid-columnHeaderTitle': {
                        fontWeight: 'bold',
                    },
                }}
                checkboxSelection
                pageSizeOptions={[5, 10, 20]}
                disableRowSelectionOnClick
            />

        </Paper>
    );
}