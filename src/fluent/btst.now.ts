import { BooleanColumn, DateColumn, StringColumn, Table } from "@servicenow/sdk/core"

export const x_2216795_hw_to_do = Table({
    name: 'x_2216795_hw_to_do',
    label: 'To-do Items',
    extends: 'task',
    schema: {
        deadline: DateColumn({ label: 'Deadline' }),
        matrix: StringColumn({
            label: 'Matrix',
            choices: {
                do: { label: 'Urgent and Important' },
                decide: { label: 'Important but Not Urgent' },
                delegate: { label: 'Urgent but Not Important' },
                delete: { label: 'Neither Urgent nor Important' },
            },
        }),
        task: StringColumn({ label: 'Task', maxLength: 120 }),
        bool: BooleanColumn({ label: 'Bool' }),
    },
})