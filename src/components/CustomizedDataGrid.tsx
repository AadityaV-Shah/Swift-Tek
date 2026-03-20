import { DataGrid } from '@mui/x-data-grid';
import { columns, rows } from '../internals/data/gridData';

export default function CustomizedDataGrid() {
    return (
        <DataGrid
            checkboxSelection
            rows={rows}
            columns={columns}
            getRowClassName={(params) =>
                params.indexRelativeToCurrentPage % 2 === 0 ? 'even' : 'odd'
            }
            initialState={{
                pagination: { paginationModel: { pageSize: 20 } },
            }}
            pageSizeOptions={[10, 20, 50]}
            disableColumnResize
            density="compact"
            sx={{
                bgcolor: "#0c1017",
                color: "white",
                border: "1px solid grey",

                // Column headers - Updated for v6/v7
                "& .MuiDataGrid-columnContainer": {
                    bgcolor: "#0c1017 !important",
                },
                "& .MuiDataGrid-columnHeader": {
                    bgcolor: "#0c1017",
                    color: "white",
                },
                // This targets the actual background of the header row
                "& .MuiDataGrid-columnHeaders": {
                    backgroundColor: "#0c1017",
                    borderBottom: "1px solid grey",
                },

                // Cells
                "& .MuiDataGrid-cell": {
                    borderBottom: "1px solid rgba(255,255,255,0.08)",
                },

                // Footer
                "& .MuiDataGrid-footerContainer": {
                    bgcolor: "#0c1017",
                    color: "white",
                    borderTop: "1px solid grey",
                    alignItems: "center",
                },

                // Checkbox color
                "& .MuiCheckbox-root": {
                    color: "white",
                },

                // Pagination text
                "& .MuiTablePagination-root": {
                    color: "white",
                },

                // Icons (sort, filter, menu)
                "& .MuiSvgIcon-root": {
                    color: "white",
                },

                // Row hover
                "& .MuiDataGrid-row:hover": {
                    bgcolor: "rgba(255,255,255,0.05)",
                },

                "& .MuiDataGrid-row.Mui-selected": {
                    backgroundColor: "rgba(0, 150, 255, 0.2) !important",
                },

                "& .MuiDataGrid-row.Mui-selected:hover": {
                    backgroundColor: "rgba(0, 150, 255, 0.3) !important",
                },
                // Target the specific internal toolbar of the TablePagination
                '& .MuiTablePagination-toolbar': {
                    display: 'flex',
                    alignItems: 'center', // This handles the vertical centering
                    minHeight: 'unset',   // Removes potential fixed height constraints
                    height: '52px',       // Or whatever height your footer bar is set to
                },

                // Ensure the labels and "Rows per page" text are aligned
                '& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows': {
                    margin: 0,
                    lineHeight: 'inherit',
                    display: 'flex',
                    alignItems: 'center',
                },

                // Center the icons/arrows vertically
                '& .MuiTablePagination-actions': {
                    display: 'inline-flex',
                    alignItems: 'center',
                }
            }}
            slotProps={{
                filterPanel: {
                    filterFormProps: {
                        logicOperatorInputProps: {
                            variant: 'outlined',
                            size: 'small',
                        },
                        columnInputProps: {
                            variant: 'outlined',
                            size: 'small',
                            sx: { mt: 'auto' },
                        },
                        operatorInputProps: {
                            variant: 'outlined',
                            size: 'small',
                            sx: { mt: 'auto' },
                        },
                        valueInputProps: {
                            InputComponentProps: {
                                variant: 'outlined',
                                size: 'small',
                            },
                        },
                    },
                },
            }}
        />
    );
}