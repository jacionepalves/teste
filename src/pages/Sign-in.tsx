
import  CardTitleForm from "@/components/commons/CardTitleForm";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import LoginForm from "@/components/commons/login-form";
import NavigationLinkScreen from "@/components/commons/navigation-link-screen";
import FooterCard from "@/components/commons/footer-card";
import CardImage from "@/components/commons/CardImage";

export default function SignInPage(){
    return(                
         <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
            <Card className="py-8 px-4">

                <CardImage />

                <CardTitleForm title="Login" description="Por favor entre com suas credenciais para fazer login."/>        

                <CardContent> 
                  <LoginForm />

                  <NavigationLinkScreen/>

                </CardContent>
                    <FooterCard/>                
                <CardFooter>

                </CardFooter>
            </Card>
         </main>              
    );
}