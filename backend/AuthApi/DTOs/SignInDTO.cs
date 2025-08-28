using System.ComponentModel.DataAnnotations;

namespace AuthApi.Dtos;

public class SignInDto
{
    [Required] public string UserNameOrEmail { get; set; } = default!;
    [Required] public string Password { get; set; } = default!;
}