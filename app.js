$(document).ready(function () {

    $("#addTask").click(function () {
        let task = $("#taskInput").val();
        if (task === "") return;

        $("#todoList").append(`
            <li>
                ${task}
                <button class='delete'>Delete</button>
                <button class='complete'>Done</button>
            </li>
        `);

        $("#taskInput").val("");
    });

    // delete task
    $(document).on("click", ".delete", function () {
        $(this).parent().remove();
    });

    // mark as completed
    $(document).on("click", ".complete", function () {
        $(this).parent().toggleClass("done");
    });
});

