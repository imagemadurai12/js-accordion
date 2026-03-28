$(document).ready(function(){
    $('.set-heading').click(function(){

        if($(this).hasClass('active'))
        {
            $(this).removeClass('active');
            $(this).find('i').removeClass('fa-minus').addClass('fa-plus');
            $(this).siblings('.set-content').slideUp(200);
        }
        else{
            $('.set-heading span i').removeClass('fa-minus').addClass('fa-plus');
            $(this).find('i').removeClass('fa-plus').addClass('fa-minus');
    
            $('.set-heading').removeClass('active');
            $(this).addClass('active');
    
            $('.set-heading').siblings('.set-content').slideUp(200);
            $(this).siblings('.set-content').slideDown(200);
        }
    })
})