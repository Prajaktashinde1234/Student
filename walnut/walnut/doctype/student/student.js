frappe.ui.form.on('Student', {
    refresh: function (frm) {

        // Always show button if Student is saved and Active
        if (!frm.is_new() && frm.doc.status === "Active") {

            frm.add_custom_button(__('Create Student Task'), function () {
                create_student_task(frm);
            });
        }
    }
});

function create_student_task(frm) {
    frappe.call({
        method: "frappe.client.insert",
        args: {
            doc: {
                doctype: "Student Task",
                task_title: "Task for " + frm.doc.student_name,
                student: frm.doc.name,
                status: "Draft",
                created_on: frappe.datetime.nowdate(),
                description: "Auto-created student task"
            }
        },
        callback: function (r) {
            if (!r.exc) {

                let task_name = r.message.name; // e.g. STASK-00001

                frappe.msgprint({
                    title: __('Success'),
                    indicator: 'green',
                    message: `
                        <b>Student Task created successfully.</b><br><br>
                        🔗 <a href="/app/student-task/${task_name}" target="_blank">
                            ${task_name}
                        </a>
                    `
                });

                // Optional: do NOT reload if you want faster UX
                // frm.reload_doc();
            }
        }
    });
}
