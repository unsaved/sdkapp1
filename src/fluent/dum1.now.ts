import { BooleanColumn, Form, List, StringColumn, Table, default_view } from '@servicenow/sdk/core'

export const x_2216795_hw_dum1 = Table({
    name: 'x_2216795_hw_dum1',
    label: 'Dum1',
    display: 'name',
    schema: {
        name: StringColumn({ label: 'Name', maxLength: 20, mandatory: true }),
        bool: BooleanColumn({ label: 'Bool' }),
    },
})

List({
    table: 'x_2216795_hw_dum1',
    view: default_view,
    columns: ['name', 'bool', 'sys_created_on'],
})

Form({
    table: 'x_2216795_hw_dum1',
    view: default_view,
    sections: [
        {
            caption: 'Dum1',
            content: [
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'name', type: 'table_field' },
                        { field: 'bool', type: 'table_field' },
                    ],
                },
            ],
        },
    ],
})
