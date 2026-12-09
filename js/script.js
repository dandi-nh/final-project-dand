$(function () {

    // Tabs: show the first panel, hide the rest
    $(".tab-panel").hide();
    $(".tab-panel").first().show();

    $(".tab-button").click(function () {
        $(".tab-button").removeClass("tab-active");
        $(this).addClass("tab-active");

        $(".tab-panel").hide();
        $("#" + $(this).data("tab")).show();
    });

    // FAQ accordion: open and close the answer under the question
    $(".faq-question").click(function () {
        $(this).next(".faq-answer").slideToggle();
        $(this).toggleClass("faq-open");
    });

    // Circular buttons for size selection: adds active state to the selected button
    const sizeButtons = document.querySelectorAll('.size-button');

    sizeButtons.forEach(button => {
        button.addEventListener('click', () => {

            sizeButtons.forEach(btn => {
                btn.classList.remove('active');
            });

            button.classList.add('active');
        });
    });

});